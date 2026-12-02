CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price INTEGER NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  weight INTEGER NOT NULL DEFAULT 250,
  description TEXT DEFAULT '',
  variants TEXT DEFAULT '[]',
  image_key TEXT,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
INSERT OR IGNORE INTO settings (key,value) VALUES
 ('store_name','ASIAN FOOD'),
 ('whatsapp',''),
 ('origin','Bandung'),
 ('tagline','Aneka makanan pilihan, siap dikirim ke seluruh Indonesia.');
