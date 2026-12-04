-- ============================================
-- TURSO DATABASE SCHEMA - AARONINK ADMIN
-- ============================================

-- 1. CATEGORÍAS/CATÁLOGOS
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  description TEXT,
  cover_image_path TEXT,
  price REAL,
  badge_label TEXT,
  order_index INTEGER DEFAULT 0,
  is_visible INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- 2. DISEÑOS
CREATE TABLE IF NOT EXISTS designs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  image_path TEXT NOT NULL,
  category_id INTEGER NOT NULL,
  in_stock INTEGER DEFAULT 1,
  order_index INTEGER DEFAULT 0,
  notes TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- 3. ÓRDENES
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_number TEXT UNIQUE NOT NULL,
  client_name TEXT NOT NULL,
  client_phone TEXT NOT NULL,
  delivery_mode TEXT NOT NULL,
  delivery_agency TEXT,
  client_notes TEXT,
  status TEXT DEFAULT 'pending',
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- 4. RELACIÓN ÓRDENES-DISEÑOS
CREATE TABLE IF NOT EXISTS order_designs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  design_id INTEGER NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (design_id) REFERENCES designs(id) ON DELETE CASCADE
);

-- 5. CONFIGURACIÓN GENERAL
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  type TEXT DEFAULT 'text',
  updated_at TEXT DEFAULT (datetime('now'))
);

-- 6. USUARIOS ADMIN
CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'admin',
  created_at TEXT DEFAULT (datetime('now'))
);

-- ÍNDICES PARA OPTIMIZACIÓN
CREATE INDEX IF NOT EXISTS idx_designs_category ON designs(category_id);
CREATE INDEX IF NOT EXISTS idx_designs_stock ON designs(in_stock);
CREATE INDEX IF NOT EXISTS idx_designs_code ON designs(code);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_date ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_number ON orders(order_number);

-- DATOS INICIALES DE CONFIGURACIÓN
INSERT OR IGNORE INTO settings (key, value, type) VALUES 
  ('whatsapp_phone', '51983753468', 'text'),
  ('yape_number', '983753468', 'text'),
  ('yape_owner', 'Samir Coronado', 'text'),
  ('show_prices', '0', 'boolean'),
  ('tren_deposit', 'S/ 5', 'text'),
  ('tren_schedule', 'Lunes a Sábado · 4:00 p.m. a 7:00 p.m.', 'text'),
  ('shalom_deposit', '50% Adelanto', 'text'),
  ('site_title', 'TATUAJES SEMIPERMANENTES', 'text'),
  ('site_subtitle', 'DURAN 12-14 DÍAS · 100% INDOLORO', 'text'),
  ('business_name', 'AaronInk Studio', 'text');
