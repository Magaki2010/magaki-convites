CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  price TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('active', 'draft')),
  image TEXT NOT NULL,
  youtube TEXT NOT NULL,
  youtube_id TEXT,
  description TEXT NOT NULL,
  pix TEXT NOT NULL,
  features TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_products_status_updated
  ON products(status, updated_at DESC);
