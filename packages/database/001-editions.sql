CREATE TABLE IF NOT EXISTS editions (
  day date PRIMARY KEY,
  talks jsonb NOT NULL CHECK (jsonb_typeof(talks) = 'array' AND jsonb_array_length(talks) <= 15)
);
