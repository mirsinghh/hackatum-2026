CREATE TABLE IF NOT EXISTS test (id INTEGER PRIMARY KEY, message TEXT NOT NULL);
INSERT INTO test(id,message) VALUES (1,'PostgreSQL connected') ON CONFLICT(id) DO UPDATE SET message=EXCLUDED.message;
