CREATE TABLE IF NOT EXISTS editions (
  day date PRIMARY KEY,
  talks jsonb NOT NULL
);

ALTER TABLE editions DROP CONSTRAINT IF EXISTS editions_talks_check;
ALTER TABLE editions
  ADD CONSTRAINT editions_talks_check
  CHECK (jsonb_typeof(talks) = 'array');
