#!/usr/bin/env python3
"""Merge i18n/zh/cNN.tsv ("id<TAB>chinese") into i18n/zh.json using i18n/chunks/cNN.txt for the English keys."""
import json, re, sys, pathlib
ROOT = pathlib.Path(__file__).parent
D = json.loads((ROOT / "i18n/zh.json").read_text()) if (ROOT / "i18n/zh.json").exists() else {}
TOKS = re.compile(r"\[/?\d+/?\]")
bad = 0
for name in sys.argv[1:]:
    keys = {}
    for line in (ROOT / "i18n/chunks" / f"{name}.txt").read_text().splitlines():
        i, src, k = line.split("\t", 2)
        keys[i] = k
    n = 0
    for line in (ROOT / "i18n/zh" / f"{name}.tsv").read_text().splitlines():
        if not line.strip() or "\t" not in line:
            continue
        i, z = line.split("\t", 1)
        i = i.strip(); z = z.strip()
        if i not in keys:
            print("unknown id", name, i); bad += 1; continue
        k = keys[i]
        if z != "=" and sorted(TOKS.findall(k)) != sorted(TOKS.findall(z)):
            print("TOKENS", name, i, "|", k[:80], "|", z[:80]); bad += 1; continue
        D[k] = z; n += 1
    missing = [i for i in keys if keys[i] not in D]
    print(name, "merged", n, "of", len(keys), "missing", missing[:12])
(ROOT / "i18n/zh.json").write_text(json.dumps(D, ensure_ascii=False, indent=0))
print("dict size", len(D), "errors", bad)
