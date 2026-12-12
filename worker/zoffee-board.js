// Zoffee class board: a Cloudflare Worker with a D1 database bound as DB.
// Stores nicknames and points only. Teachers create a class with a PIN (stored hashed).
const ORIGINS = ["https://zoffee.org", "https://www.zoffee.org", "http://localhost:8765", "http://localhost:8766"];
const MAX_POINTS = 2000, MAX_WEEKLY = 2000, MAX_GAME = 1000000;
const GAMES = ["barista-rush", "nis-cafe-tycoon", "coffee-farm", "bean-factory", "tea-lab", "bubble-tea-stand", "choco-detective", "mixture-doctor", "water-island", "fair-test-lab", "crystal-garden"];

function cors(req) {
  const o = req.headers.get("Origin") || "";
  return {
    "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : ORIGINS[0],
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}
function json(req, data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { ...cors(req), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
const bad = (req, msg, status = 400) => json(req, { error: msg }, status);

function cleanNick(s) {
  s = String(s || "").replace(/[<>"'`&\\\u0000-\u001f]/g, "").replace(/\s+/g, " ").trim();
  return [...s].slice(0, 16).join("");
}
function cleanName(s) {
  s = String(s || "").replace(/[<>"'`&\\\u0000-\u001f]/g, "").replace(/\s+/g, " ").trim();
  return [...s].slice(0, 30).join("");
}
// best-effort brute-force guard for teacher PINs (per Worker isolate; resets when the isolate restarts)
const FAILS = new Map();
function pinLocked(code) {
  const f = FAILS.get(code);
  if (!f) return false;
  if (Date.now() - f.t > 15 * 60 * 1000) { FAILS.delete(code); return false; }
  return f.n >= 20;
}
function pinFail(code) {
  const f = FAILS.get(code);
  if (!f || Date.now() - f.t > 15 * 60 * 1000) FAILS.set(code, { n: 1, t: Date.now() }); else f.n++;
  if (FAILS.size > 5000) FAILS.clear();
}
function cleanCode(s) { return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8); }
const int = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(Number(v) || 0)));
const weekOK = (w) => /^\d{4}-W\d{2}$/.test(String(w || ""));

async function hashPin(code, pin) {
  const data = new TextEncoder().encode("zoffee:" + code + ":" + pin);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function newCode() {
  const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const r = crypto.getRandomValues(new Uint8Array(6));
  return [...r].map((x) => A[x % A.length]).join("");
}
async function getClass(env, code) {
  return env.DB.prepare("SELECT code, name, pin_hash FROM classes WHERE code = ?").bind(code).first();
}
async function checkPin(env, cls, pin) {
  return cls && cls.pin_hash === (await hashPin(cls.code, String(pin || "")));
}

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req) });
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    let body = {};
    if (req.method === "POST") {
      if (+(req.headers.get("Content-Length") || 0) > 4000) return bad(req, "Too big", 413);
      let raw = "";
      try { raw = await req.text(); } catch { return bad(req, "Bad JSON"); }
      if (raw.length > 4000) return bad(req, "Too big", 413);
      try { body = JSON.parse(raw) || {}; } catch { return bad(req, "Bad JSON"); }
      if (typeof body !== "object") return bad(req, "Bad JSON");
    }
    const now = Date.now();
    try {
      if (path === "/" ) return json(req, { ok: true, service: "zoffee-board" });

      // Teacher: create a class
      if (path === "/class" && req.method === "POST") {
        const name = cleanName(body.name) || "My class";
        const pin = String(body.pin || "");
        if (pin.length < 6 || pin.length > 40) return bad(req, "The PIN must be 6 to 40 characters.");
        let code = newCode();
        for (let i = 0; i < 5 && (await getClass(env, code)); i++) code = newCode();
        await env.DB.prepare("INSERT INTO classes (code, name, pin_hash, created) VALUES (?, ?, ?, ?)").bind(code, name, await hashPin(code, pin), now).run();
        return json(req, { code, name });
      }

      // Look up a class name (students joining)
      const mClass = path.match(/^\/class\/([A-Za-z0-9]+)$/);
      if (mClass && req.method === "GET") {
        const cls = await getClass(env, cleanCode(mClass[1]));
        return cls ? json(req, { code: cls.code, name: cls.name }) : bad(req, "No class with that code.", 404);
      }

      // Student: sync passport points
      if (path === "/score" && req.method === "POST") {
        const code = cleanCode(body.class), nick = cleanNick(body.nick);
        if (!code || !nick) return bad(req, "Class code and nickname needed.");
        if (!(await getClass(env, code))) return bad(req, "No class with that code.", 404);
        await env.DB.prepare(
          "INSERT INTO players (class, nick, points, level, stamps, updated) VALUES (?, ?, ?, ?, ?, ?) " +
          "ON CONFLICT (class, nick) DO UPDATE SET points = excluded.points, level = excluded.level, stamps = excluded.stamps, updated = excluded.updated"
        ).bind(code, nick, int(body.points, 0, MAX_POINTS), String(body.level || "").slice(0, 24), int(body.stamps, 0, 200), now).run();
        return json(req, { ok: true });
      }

      // Student: weekly challenge result (keeps the best)
      if (path === "/weekly" && req.method === "POST") {
        const code = cleanCode(body.class), nick = cleanNick(body.nick), week = String(body.week || "");
        if (!code || !nick || !weekOK(week)) return bad(req, "Class, nickname and week needed.");
        if (!(await getClass(env, code))) return bad(req, "No class with that code.", 404);
        const score = int(body.score, 0, MAX_WEEKLY), t = int(body.time_ms, 0, 3600000);
        await env.DB.prepare(
          "INSERT INTO weekly (class, week, nick, score, time_ms, updated) VALUES (?, ?, ?, ?, ?, ?) " +
          "ON CONFLICT (class, week, nick) DO UPDATE SET score = excluded.score, time_ms = excluded.time_ms, updated = excluded.updated " +
          "WHERE excluded.score > weekly.score OR (excluded.score = weekly.score AND excluded.time_ms < weekly.time_ms)"
        ).bind(code, week, nick, score, t, now).run();
        return json(req, { ok: true });
      }

      // Student: my own numbers only (names of others are never sent to students)
      const mBoard = path.match(/^\/board\/([A-Za-z0-9]+)$/);
      if (mBoard && req.method === "GET") {
        const code = cleanCode(mBoard[1]), cls = await getClass(env, code);
        if (!cls) return bad(req, "No class with that code.", 404);
        const nick = cleanNick(url.searchParams.get("nick"));
        const week = weekOK(url.searchParams.get("week")) ? url.searchParams.get("week") : null;
        const out = { code, name: cls.name, me: null, wk: null, games: {} };
        if (nick) {
          const p = await env.DB.prepare("SELECT points, level, stamps FROM players WHERE class = ? AND nick = ?").bind(code, nick).first();
          const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM players WHERE class = ?").bind(code).first();
          if (p) {
            const r = await env.DB.prepare("SELECT COUNT(*) AS r FROM players WHERE class = ? AND points > ?").bind(code, p.points).first();
            out.me = { points: p.points, level: p.level, stamps: p.stamps, rank: r.r + 1, of: n.n };
          }
          if (week) {
            const w = await env.DB.prepare("SELECT score FROM weekly WHERE class = ? AND week = ? AND nick = ?").bind(code, week, nick).first();
            if (w) out.wk = { score: w.score };
          }
          const gs = await env.DB.prepare("SELECT game, score FROM game_scores WHERE class = ? AND name = ?").bind(code, nick).all();
          gs.results.forEach((r) => { out.games[r.game] = r.score; });
        }
        return json(req, out);
      }

      // Student: best score in a game (kept private; only the teacher sees rankings)
      if (path === "/gscore" && req.method === "POST") {
        const code = cleanCode(body.class), name = cleanNick(body.name), game = String(body.game || "");
        if (!code || !name || !GAMES.includes(game)) return bad(req, "Class, name and game needed.");
        if (!(await getClass(env, code))) return bad(req, "No class with that code.", 404);
        const score = int(body.score, 0, MAX_GAME), detail = String(body.detail || "").slice(0, 120);
        await env.DB.prepare(
          "INSERT INTO game_scores (class, name, game, score, detail, updated) VALUES (?, ?, ?, ?, ?, ?) " +
          "ON CONFLICT (class, name, game) DO UPDATE SET score = excluded.score, detail = excluded.detail, updated = excluded.updated WHERE excluded.score >= game_scores.score"
        ).bind(code, name, game, score, detail, now).run();
        const b = await env.DB.prepare("SELECT score FROM game_scores WHERE class = ? AND name = ? AND game = ?").bind(code, name, game).first();
        return json(req, { ok: true, best: b ? b.score : score });
      }

      // Student: anonymous feedback about a game
      if (path === "/feedback" && req.method === "POST") {
        const game = String(body.game || "");
        const text = String(body.text || "").replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, 800);
        if (!GAMES.includes(game) && game !== "site") return bad(req, "Unknown game.");
        if (text.length < 3) return bad(req, "Please write a bit more.");
        const code = cleanCode(body.class);
        await env.DB.prepare("INSERT INTO feedback (game, text, class, created) VALUES (?, ?, ?, ?)").bind(game, text, code || null, now).run();
        return json(req, { ok: true });
      }

      // Teacher: manage the class (PIN needed)
      if (path === "/admin" && req.method === "POST") {
        const code = cleanCode(body.class), cls = await getClass(env, code);
        if (pinLocked(code)) return bad(req, "Too many wrong PINs. Wait 15 minutes and try again.", 429);
        if (!(await checkPin(env, cls, body.pin))) { pinFail(code); return bad(req, "Wrong class code or PIN.", 403); }
        FAILS.delete(code);
        const nick = cleanNick(body.nick);
        if (body.action === "check") return json(req, { ok: true, name: cls.name });
        if (body.action === "board") {
          const week = weekOK(body.week) ? body.week : null;
          const players = await env.DB.prepare("SELECT nick, points, level, stamps, updated FROM players WHERE class = ? ORDER BY points DESC, updated ASC").bind(code).all();
          const weekly = week ? await env.DB.prepare("SELECT nick, score, time_ms FROM weekly WHERE class = ? AND week = ? ORDER BY score DESC, time_ms ASC").bind(code, week).all() : { results: [] };
          const games = await env.DB.prepare("SELECT name, game, score, detail, updated FROM game_scores WHERE class = ? ORDER BY game, score DESC").bind(code).all();
          return json(req, { ok: true, name: cls.name, players: players.results, weekly: weekly.results, games: games.results, week });
        }
        if (body.action === "feedback") {
          const fb = await env.DB.prepare("SELECT id, game, text, class, created FROM feedback WHERE class = ? OR class IS NULL ORDER BY created DESC LIMIT 300").bind(code).all();
          return json(req, { ok: true, feedback: fb.results });
        }
        if (body.action === "delfb") {
          await env.DB.prepare("DELETE FROM feedback WHERE id = ? AND (class = ? OR class IS NULL)").bind(int(body.id, 0, 1e12), code).run();
          return json(req, { ok: true });
        }
        if (body.action === "remove" && nick) {
          await env.DB.batch([
            env.DB.prepare("DELETE FROM players WHERE class = ? AND nick = ?").bind(code, nick),
            env.DB.prepare("DELETE FROM weekly WHERE class = ? AND nick = ?").bind(code, nick),
            env.DB.prepare("DELETE FROM game_scores WHERE class = ? AND name = ?").bind(code, nick),
          ]);
          return json(req, { ok: true });
        }
        if (body.action === "rename") {
          const name = cleanName(body.name);
          if (!name) return bad(req, "Name needed.");
          await env.DB.prepare("UPDATE classes SET name = ? WHERE code = ?").bind(name, code).run();
          return json(req, { ok: true, name });
        }
        if (body.action === "reset") {
          await env.DB.batch([
            env.DB.prepare("DELETE FROM players WHERE class = ?").bind(code),
            env.DB.prepare("DELETE FROM weekly WHERE class = ?").bind(code),
            env.DB.prepare("DELETE FROM game_scores WHERE class = ?").bind(code),
          ]);
          return json(req, { ok: true });
        }
        return bad(req, "Unknown action.");
      }
      return bad(req, "Not found", 404);
    } catch (e) {
      return bad(req, "Server error", 500);
    }
  },
};
