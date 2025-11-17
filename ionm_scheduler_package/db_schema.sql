CREATE TABLE IF NOT EXISTS sessions(
 id SERIAL PRIMARY KEY,
 patient TEXT,
 procedure TEXT,
 timestamp TIMESTAMP,
 status TEXT
);