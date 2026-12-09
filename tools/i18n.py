#!/usr/bin/env python3
"""Zoffee i18n: extract translatable units from built English pages, and write /zh/ copies.

Units:
  * leaf blocks (p, li, h1-h6, button, label, td, ...) whose content is text + inline tags.
    Inline tags become tokens [1]...[/1] (void tags: [1/]) so a sentence is translated as a whole.
  * selected attributes (alt, aria-label, placeholder, title, data-title, some meta content).
  * string literals inside <script> blocks (and in app.js) that look like display text.
Dictionary: i18n/zh.json  {english_key: chinese}. A value of "=" keeps the English.
"""
import json, re, sys, pathlib, html as H

ROOT = pathlib.Path(__file__).parent
SITE = ROOT / "site"
DICT = ROOT / "i18n" / "zh.json"
BLOCK = {"p", "li", "h1", "h2", "h3", "h4", "h5", "h6", "button", "label", "td", "th", "summary", "figcaption",
         "dt", "dd", "div", "title", "option", "legend", "caption", "blockquote", "section", "article", "header",
         "footer", "nav", "main", "ul", "ol", "table", "tr", "tbody", "thead", "form", "details", "figure", "aside", "select"}
INLINE = {"a", "b", "strong", "i", "em", "span", "small", "br", "sup", "sub", "code", "mark", "u", "abbr", "kbd", "img", "input", "wbr", "s"}
VOID = {"br", "img", "input", "wbr", "hr", "meta", "link"}
TAG = r"""<(?:[^>"']|"[^"]*"|'[^']*')*>"""
TOK = re.compile(r"<!--.*?-->|<script\b[^>]*>.*?</script\s*>|<style\b[^>]*>.*?</style\s*>|<svg\b.*?</svg\s*>|" + TAG + r"|[^<]+", re.S | re.I)
LETTERS = re.compile(r"[A-Za-z]{2,}")


def norm(s):
    return " ".join(s.split())


def tagname(t):
    m = re.match(r"</?\s*([a-zA-Z0-9-]+)", t)
    return m.group(1).lower() if m else ""


# ---------- block units ----------
def block_units(doc):
    """(start, end) spans to translate: leaf blocks (text + inline tags only) and loose text nodes."""
    toks = [(m.start(), m.end(), m.group(0)) for m in TOK.finditer(doc)]
    spans = []
    stack = []  # [name, content_start, leaf, has_text, loose_texts]
    loose_top = []
    for s, e, t in toks:
        if t.startswith("<!--"):
            continue
        if re.match(r"<(script|style)\b", t, re.I):
            if stack: stack[-1][2] = False
            continue
        if re.match(r"<svg\b", t, re.I):
            continue  # atomic inline token
        if t.startswith("<"):
            n = tagname(t)
            if t.startswith("</"):
                if n in BLOCK:
                    for i in range(len(stack) - 1, -1, -1):
                        if stack[i][0] == n:
                            name, cs, leaf, has, loose = stack[i]
                            if leaf and has:
                                spans.extend(split_span(doc, cs, s))
                            elif not leaf:
                                spans.extend(loose)
                            del stack[i:]
                            if stack and not leaf:
                                pass
                            break
                continue
            if n in BLOCK and not t.endswith("/>"):
                if stack:
                    stack[-1][2] = False
                stack.append([n, e, True, False, []])
            continue
        if t.strip():
            if stack:
                stack[-1][3] = True
                stack[-1][4].append((s, e))
            else:
                loose_top.append((s, e))
    return sorted(set(spans + loose_top))


def split_span(doc, a, b):
    """A leaf whose only text lives inside 2+ separate inline children is a group of labels: split it."""
    inner = doc[a:b]
    toks = [(m.start() + a, m.end() + a, m.group(0)) for m in re.finditer(r"<!--.*?-->|<svg\b.*?</svg\s*>|" + TAG + r"|[^<]+", inner, re.S | re.I)]
    depth, outside_text, kids, cur = 0, False, [], None
    for s, e, t in toks:
        if t.startswith("<!--") or re.match(r"<svg\b", t, re.I):
            continue
        if t.startswith("<"):
            n = tagname(t)
            if t.startswith("</"):
                depth -= 1
                if depth == 0 and cur is not None:
                    kids.append((cur, s)); cur = None
            elif n in VOID or t.endswith("/>"):
                pass
            else:
                if depth == 0: cur = e
                depth += 1
        elif t.strip() and depth == 0:
            if LETTERS.search(t) or len(t.strip()) > 2:
                outside_text = True
    if outside_text or len(kids) < 2:
        return [(a, b)]
    out = []
    for cs, ce in kids:
        if LETTERS.search(re.sub(r"<[^>]+>", "", doc[cs:ce])):
            out.extend(split_span(doc, cs, ce))
    return out


_raw_cache = {}
def in_raw(doc, pos):
    key = id(doc)
    if key not in _raw_cache:
        _raw_cache.clear()
        _raw_cache[key] = [(m.start(), m.end()) for m in re.finditer(r"<(script|style|svg)\b.*?</\1\s*>", doc, re.S | re.I)]
    return any(a <= pos < b for a, b in _raw_cache[key])


def tokenize_inline(inner):
    """inner html -> (key with [n] tokens, list of original tags)."""
    tags = []
    stack = []
    parts = []
    for m in re.finditer(r"<!--.*?-->|<svg\b.*?</svg\s*>|" + TAG + r"|[^<]+", inner, re.S | re.I):
        t = m.group(0)
        if t.startswith("<!--"):
            tags.append(t); parts.append("[%d/]" % len(tags)); continue
        if re.match(r"<svg\b", t, re.I):
            tags.append(t); parts.append("[%d/]" % len(tags)); continue
        if t.startswith("<"):
            n = tagname(t)
            if t.startswith("</"):
                # find matching open
                for i in range(len(stack) - 1, -1, -1):
                    if stack[i][0] == n:
                        idx = stack[i][1]; del stack[i]; break
                else:
                    idx = None
                if idx is None:
                    tags.append(t); parts.append("[%d/]" % len(tags))
                else:
                    parts.append("[/%d]" % idx)
            else:
                tags.append(t)
                k = len(tags)
                if n in VOID or t.endswith("/>"):
                    parts.append("[%d/]" % k)
                else:
                    stack.append((n, k)); parts.append("[%d]" % k)
        else:
            parts.append(H.unescape(t))
    return norm("".join(parts)), tags


def detokenize(zh, tags, inner):
    """Chinese with [n] tokens -> html, reusing the original tags."""
    closes = {}
    for m in re.finditer(r"<[^>]+>", inner):
        pass
    def opentag(k): return tags[k - 1]
    def closetag(k):
        return "</%s>" % tagname(tags[k - 1])
    out = []
    for m in re.finditer(r"\[(/?)(\d+)(/?)\]|[^\[]+|\[", zh):
        if m.group(2):
            k = int(m.group(2))
            if k < 1 or k > len(tags):
                raise ValueError("bad token %s in %r" % (m.group(0), zh))
            if m.group(1): out.append(closetag(k))
            else: out.append(opentag(k))
        else:
            out.append(m.group(0).replace("<", "&lt;"))
    return "".join(out)


# ---------- attributes ----------
ATTR = re.compile(r'\s(alt|aria-label|placeholder|title|data-title)="([^"]*)"')
META = re.compile(r'(<meta\s+(?:name|property)="(?:description|og:title|og:description|og:image:alt|twitter:title|twitter:description)"\s+content=")([^"]*)(")')


# ---------- script literals ----------
LIT = re.compile(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'')
SKIP_LIT = re.compile(r"^(#|\.|https?:|zoffee-|data:|M\d|[a-z-]+:|rgba?\(|var\(|translate|scale|rotate|[\w-]+\.(html|svg|png|jpg|json|js|css))")


def js_unescape(s):
    try:
        return json.loads('"' + s.replace('\\\'', "'").replace('"', '\\"').replace('\\\\"', '\\"') + '"')
    except Exception:
        return s.encode().decode("unicode_escape", errors="ignore")


CTX_SKIP = re.compile(r"(className\s*[+]?=|classList\.\w+\(|querySelector(All)?\(|getElementById\(|setAttribute\(\s*|addEventListener\(|createElement(NS)?\(|zStore\(|getItem\(|setItem\(|removeItem\(|\.matches\(|closest\(|toggle\(|\.dataset\.\w+\s*===?|getPropertyValue\(|setProperty\(|style\.\w+\s*=|\.href\s*=|\bsrc\s*=|\.type\s*===?|\.key\s*===?|\.className\s*===?)\s*$")


SKIP_JS = {"filter paper", "fair test"}  # literals used as data values (compared in code)


def lit_ok(v):
    if not LETTERS.search(v): return False
    if v in SKIP_JS: return False
    vt = re.sub(r"<[a-zA-Z/][^<>]*>", "", v)  # attributes inside complete tags are fine
    if '="' in vt or re.search(r'\w=$', vt): return False
    if re.search(r"px\)|rotate\(|translate\(|scale\(|\bvar\(--", v): return False
    if re.search(r"\w='|;\s*[a-z-]+\s*:|px;|^[;:]|#[0-9A-Fa-f]{6}\b|^\s*[a-z]+\s+class=|^\[?\d*\]?(tr|td|div|span|button|select|option|svg|line|rect|text|path|circle) ", vt): return False
    if re.fullmatch(r"[\w./%-]+\.(jpe?g|png|svg|gif|webp|html|json|js|css)", v, re.I): return False
    if v.startswith(("games/", "assets/", "../", "/")): return False
    if re.fullmatch(r"\s*[a-z]+(-[a-z]+)*\s*", v): return False
    if SKIP_LIT.match(v): return False
    if re.fullmatch(r"[a-z0-9_\-]+", v): return False         # keys, ids, single lowercase words
    if re.fullmatch(r"[A-Za-z0-9_\-]+(\s*[,;:]\s*[A-Za-z0-9_\-#.%()\s]+)*", v) and " " not in v.strip() and not v[:1].isupper(): return False
    if re.search(r"^\s*(function|var|return|document\.|window\.)", v): return False
    if re.fullmatch(r"[\w\s.#>:\[\]=\"'(),-]+", v) and re.search(r"(^|\s)[.#][a-z]", v): return False  # selectors
    if v.startswith("<") and re.fullmatch(r"(<[^>]+>\s*)+", v): return False
    if not LETTERS.search(vt): return False
    return True


def script_spans(doc):
    for m in re.finditer(r"(<script\b[^>]*>)(.*?)(</script\s*>)", doc, re.S | re.I):
        if "ld+json" in m.group(1): continue
        if re.search(r'\bsrc=', m.group(1)): continue
        yield m.start(2), m.end(2)


def lit_units(code, base=0):
    for m in LIT.finditer(code):
        if CTX_SKIP.search(code[max(0, m.start() - 40):m.start()]): continue
        raw = m.group(1) if m.group(1) is not None else m.group(2)
        q = '"' if m.group(1) is not None else "'"
        v = js_unescape(raw) if "\\" in raw else raw
        if lit_ok(v):
            yield base + m.start(), base + m.end(), v, q


def lit_key(v):
    if "<" in v and re.search(r"<[a-z/]", v):
        k, tags = tokenize_inline(v)
        # keep leading/trailing spaces meaningful for concatenation
        lead = v[:len(v) - len(v.lstrip())]; trail = v[len(v.rstrip()):]
        return k, tags, lead, trail
    lead = v[:len(v) - len(v.lstrip())]; trail = v[len(v.rstrip()):]
    return norm(v), [], lead, trail


# ---------- text inside markup strings and SVG ----------
SEG = re.compile(r"(?:(?<=>)|^)([^<>]*[A-Za-z]{2,}[^<>]*?)(?=<|$)")
SVGTXT = re.compile(r"(<(text|tspan|title)\b[^>]*>)([^<]*[A-Za-z]{2,}[^<]*)(</\2>)", re.I)


def markup_segments(v):
    """Text runs between tags inside a JS string that holds HTML."""
    if "<" not in v and ">" not in v:
        return []
    out = []
    for m in SEG.finditer(v):
        t = m.group(1)
        if m.start() == 0 and not v.startswith(t):
            continue
        if re.search(r"[=;{}()]|^\s*['\"]", t):
            continue
        if re.fullmatch(r"\s*[a-z-]+\s*", t) and m.start() == 0:
            continue
        if t.strip():
            out.append((m.start(1), m.end(1), t))
    return out


def svg_spans(doc):
    for m in re.finditer(r"<svg\b.*?</svg\s*>", doc, re.S | re.I):
        yield m.start(), m.end()


# ---------- extract ----------
def extract_doc(doc, units, src):
    for s, e in block_units(doc):
        inner = doc[s:e]
        if not LETTERS.search(re.sub(r"<[^>]+>", "", inner)): continue
        k, _ = tokenize_inline(inner)
        units.setdefault(k, src)
    for m in ATTR.finditer(doc):
        v = H.unescape(m.group(2))
        if LETTERS.search(v) and not re.fullmatch(r"[a-z0-9_\-]+", v): units.setdefault(norm(v), src)
    for m in META.finditer(doc):
        v = H.unescape(m.group(2))
        if LETTERS.search(v): units.setdefault(norm(v), src)
    for a, b in script_spans(doc):
        for s, e, v, q in lit_units(doc[a:b], a):
            units.setdefault(lit_key(v)[0], src + ":js")
        for s, e, v in raw_markup_lits(doc[a:b]):
            for x, y, t in markup_segments(v):
                units.setdefault(norm(H.unescape(t)), src + ":mk")
    for a, b in svg_spans(doc):
        for m in SVGTXT.finditer(doc[a:b]):
            units.setdefault(norm(H.unescape(m.group(3))), src + ":svg")


def raw_markup_lits(code, base=0):
    """String literals that look like HTML fragments and were skipped by lit_ok."""
    for m in LIT.finditer(code):
        if CTX_SKIP.search(code[max(0, m.start() - 40):m.start()]): continue
        raw = m.group(1) if m.group(1) is not None else m.group(2)
        if ("<" in raw or ">" in raw) and not lit_ok(raw):
            yield base + m.start() + 1, base + m.end() - 1, raw


def extract_all():
    units = {}
    pages = sorted(p for p in SITE.glob("*.html") if p.stem not in ("404",) and not p.stem.startswith("google"))
    order = ["index", "hook", "history", "bean", "science", "types", "why", "filter", "lab", "chromatography",
             "evaporation", "distill", "quiz", "glossary", "games", "passport", "challenge", "board", "credits"]
    pages.sort(key=lambda p: order.index(p.stem) if p.stem in order else 99)
    for p in pages:
        extract_doc(p.read_text(), units, p.stem)
    app = (SITE / "assets" / "app.js").read_text()
    for s, e, v, q in lit_units(app):
        units.setdefault(lit_key(v)[0], "app.js")
    for s, e, v in raw_markup_lits(app):
        for x, y, t in markup_segments(v):
            units.setdefault(norm(t), "app.js:mk")
    return units


# ---------- apply ----------
def tr(key, D):
    v = D.get(key)
    if v is None or v == "=" or v == key: return None
    return v


def markup_reps(code, base, D, missing, q_esc=True):
    reps = []
    for s, e, v in raw_markup_lits(code, base):
        for x, y, t in markup_segments(v):
            k = norm(H.unescape(t)); z = tr(k, D)
            if z is None:
                missing.add(k); continue
            lead = t[:len(t) - len(t.lstrip())]; trail = t[len(t.rstrip()):]
            z = z.replace("\\", "\\\\").replace('"', '\\"').replace("'", "\\'")
            reps.append((s + x, s + y, lead + z + trail))
    return reps


def apply_doc(doc, D, missing):
    # 1. scripts first (record replacements by position)
    reps = []
    for a, b in script_spans(doc):
        reps.extend(markup_reps(doc[a:b], a, D, missing))
    for a, b in svg_spans(doc):
        for m in SVGTXT.finditer(doc[a:b]):
            k = norm(H.unescape(m.group(3))); z = tr(k, D)
            if z is None:
                missing.add(k); continue
            reps.append((a + m.start(3), a + m.end(3), H.escape(z, quote=False)))
    for a, b in script_spans(doc):
        for s, e, v, q in lit_units(doc[a:b], a):
            k, tags, lead, trail = lit_key(v)
            z = tr(k, D)
            if z is None:
                missing.add(k); continue
            out = lead + (detokenize(z, tags, v) if tags else z) + trail
            js = json.dumps(out, ensure_ascii=False)
            if q == "'":
                js = "'" + js[1:-1].replace("\\\"", "\"").replace("'", "\\'") + "'"
            reps.append((s, e, js))
    # 2. block units
    for s, e in block_units(doc):
        inner = doc[s:e]
        if not LETTERS.search(re.sub(r"<[^>]+>", "", inner)): continue
        k, tags = tokenize_inline(inner)
        z = tr(k, D)
        if z is None:
            missing.add(k); continue
        lead = inner[:len(inner) - len(inner.lstrip())]; trail = inner[len(inner.rstrip()):]
        reps.append((s, e, lead + detokenize(z, tags, inner) + trail))
    reps.sort()
    # drop overlaps (keep the first)
    out, pos = [], 0
    for s, e, t in reps:
        if s < pos: continue
        out.append(doc[pos:s]); out.append(t); pos = e
    out.append(doc[pos:])
    doc = "".join(out)

    # 3. attributes
    def ra(m):
        v = H.unescape(m.group(2)); z = tr(norm(v), D)
        if z is None:
            if LETTERS.search(v) and not re.fullmatch(r"[a-z0-9_\-]+", v): missing.add(norm(v))
            return m.group(0)
        return ' %s="%s"' % (m.group(1), H.escape(z))
    doc = ATTR.sub(ra, doc)
    def rm(m):
        z = tr(norm(H.unescape(m.group(2))), D)
        return m.group(1) + (H.escape(z) if z else m.group(2)) + m.group(3)
    doc = META.sub(rm, doc)
    return doc


def apply_js(code, D, missing):
    reps = markup_reps(code, 0, D, missing)
    for s, e, v, q in lit_units(code):
        k, tags, lead, trail = lit_key(v)
        z = tr(k, D)
        if z is None:
            missing.add(k); continue
        out = lead + (detokenize(z, tags, v) if tags else z) + trail
        js = json.dumps(out, ensure_ascii=False)
        if q == "'": js = "'" + js[1:-1].replace("\\\"", "\"").replace("'", "\\'") + "'"
        reps.append((s, e, js))
    out, pos = [], 0
    for s, e, t in sorted(reps):
        out.append(code[pos:s]); out.append(t); pos = e
    out.append(code[pos:])
    return "".join(out)


def load_dict():
    D = json.loads(DICT.read_text()) if DICT.exists() else {}
    return D


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "stats"
    if cmd == "extract":
        U = extract_all(); D = load_dict()
        todo = [(k, src) for k, src in U.items() if k not in D]
        (ROOT / "i18n").mkdir(exist_ok=True)
        json.dump(todo, open(ROOT / "i18n" / "todo.json", "w"), ensure_ascii=False, indent=0)
        print("units", len(U), "todo", len(todo), "chars", sum(len(k) for k, _ in todo))
