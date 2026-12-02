CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  price INTEGER NOT NULL DEFAULT 0,
  image_url TEXT DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS product_variants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  price INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY(product_id) REFERENCES products(id) ON DELETE CASCADE
);

INSERT INTO products (name, description, price, image_url) VALUES
('Basreng Pedas Daun Jeruk', 'Basreng renyah dengan bumbu pedas daun jeruk.', 20000, ''),
('Basreng Original Daun Jeruk', 'Basreng gurih daun jeruk, tidak pedas.', 20000, ''),
('Basreng Mentah Chili Oil', 'Basreng mentah siap goreng dengan chili oil.', 20000, ''),
('Seblak Instan', 'Seblak instan praktis khas Asian Food.', 15000, '');
