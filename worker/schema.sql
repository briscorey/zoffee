-- D1 database "zoffee-board" (bound to the Worker as DB)
CREATE TABLE IF NOT EXISTS classes (code TEXT PRIMARY KEY, name TEXT NOT NULL, pin_hash TEXT NOT NULL, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS players (class TEXT NOT NULL, nick TEXT NOT NULL, points INTEGER NOT NULL DEFAULT 0, level TEXT, stamps INTEGER NOT NULL DEFAULT 0, updated INTEGER NOT NULL, PRIMARY KEY (class, nick));
CREATE TABLE IF NOT EXISTS weekly (class TEXT NOT NULL, week TEXT NOT NULL, nick TEXT NOT NULL, score INTEGER NOT NULL, time_ms INTEGER NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY (class, week, nick));
CREATE INDEX IF NOT EXISTS players_pts ON players (class, points DESC);
CREATE INDEX IF NOT EXISTS weekly_score ON weekly (class, week, score DESC);
