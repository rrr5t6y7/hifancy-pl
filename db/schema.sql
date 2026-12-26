CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  payment_method TEXT NOT NULL DEFAULT 'cod',
  currency TEXT NOT NULL DEFAULT 'PLN',
  locale TEXT NOT NULL DEFAULT 'pl',
  subtotal_minor INTEGER NOT NULL,
  shipping_minor INTEGER NOT NULL DEFAULT 0,
  total_minor INTEGER NOT NULL,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  street TEXT NOT NULL,
  apartment TEXT,
  postal_code TEXT NOT NULL,
  city TEXT NOT NULL,
  notes TEXT,
  items_json TEXT NOT NULL,
  ip TEXT,
  user_agent TEXT
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
