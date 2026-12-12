-- Схема D1 для PC review
-- Выполнить один раз:
--   npx wrangler d1 execute pc-review-db --remote --file=./schema.sql

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  build TEXT,
  budget TEXT,
  message TEXT,
  ip_hash TEXT,
  user_agent TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS visitors (
  fingerprint TEXT NOT NULL,
  visit_date TEXT NOT NULL,
  last_seen TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (fingerprint, visit_date)
);

CREATE INDEX IF NOT EXISTS idx_orders_created ON orders (created_at);
CREATE INDEX IF NOT EXISTS idx_orders_ip ON orders (ip_hash, created_at);
CREATE INDEX IF NOT EXISTS idx_visitors_date ON visitors (visit_date);

-- Заявки из ВК-бота. Приходят через релей: POST /api/bot-order
CREATE TABLE IF NOT EXISTS bot_orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  local_id INTEGER,
  source TEXT,
  type TEXT,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  message TEXT,
  build TEXT,
  build_id TEXT,
  price_label TEXT,
  budget TEXT,
  photos INTEGER DEFAULT 0,
  vk_user_id TEXT,
  vk_link TEXT,
  bot_created_at TEXT,
  ip_hash TEXT,
  user_agent TEXT,
  received_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_bot_orders_received ON bot_orders (received_at);
CREATE INDEX IF NOT EXISTS idx_bot_orders_user ON bot_orders (vk_user_id, received_at);
CREATE INDEX IF NOT EXISTS idx_bot_orders_type ON bot_orders (type, received_at);
