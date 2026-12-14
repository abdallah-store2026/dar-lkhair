/*
# Create products and store_settings tables for Dar Al-Atr perfume store

1. New Tables
- `products`: perfume/pack catalog items
  - `id` (uuid, primary key)
  - `name_ar` (text, not null) — Arabic name
  - `name_fr` (text, not null) — French name
  - `size_ml` (integer, not null) — volume in ml (e.g. 50, 100)
  - `price` (numeric, not null) — current price in MAD
  - `old_price` (numeric, nullable) — optional strikethrough original price
  - `badge` (text, nullable) — 'best_seller' | 'new' | 'pack' | null
  - `season` (text, not null, default 'all') — 'winter' | 'summer' | 'all'
  - `notes_top` (text) — top olfactory notes
  - `notes_heart` (text) — heart olfactory notes
  - `notes_base` (text) — base olfactory notes
  - `longevity` (text) — longevity/projection description
  - `image_url` (text) — product image URL
  - `in_stock` (boolean, default true) — false = "نفدت الكمية"
  - `sort_order` (integer, default 0) — display ordering
  - `created_at` (timestamptz)
- `store_settings`: single-row key settings for the whole store
  - `id` (integer primary key, always row id=1)
  - `store_title` (text) — used in <title> and SEO metadata
  - `primary_color` / `accent_color` (text) — brand colors
  - `hero_title` (text), `hero_image` (text) — hero banner
  - `whatsapp_number` (text) — receiving WhatsApp number (+212...)
  - `instagram_url` (text), `tiktok_url` (text)
  - `shipping_fee` (numeric) — MAD delivery fee (0 = free)
  - `facebook_pixel_id` (text) — Meta Pixel ID injected into site head
  - `updated_at` (timestamptz)
2. Security
- Enable RLS on both tables.
- Single-tenant public storefront (no sign-in screen; admin gated client-side by PIN).
- Policies: public SELECT on both; public INSERT/UPDATE/DELETE on both so the
  PIN-gated admin panel can manage the catalog via the anon-key Data API.
  Intentionally public because the app has no user accounts; admin protection
  is the PIN gate in the UI.
3. Grants
- GRANT SELECT/INSERT/UPDATE/DELETE on products and store_settings to
  anon + authenticated (Data API access).
4. Seed data
- Store settings row (id=1) with defaults: store title, WhatsApp number,
  shipping fee 30 MAD, brand colors, hero image.
- 6 demo perfumes with images, notes, badges, prices, one out of stock.
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_ar text NOT NULL,
  name_fr text NOT NULL,
  size_ml integer NOT NULL DEFAULT 100,
  price numeric(10,2) NOT NULL DEFAULT 0,
  old_price numeric(10,2),
  badge text,
  season text NOT NULL DEFAULT 'all',
  notes_top text DEFAULT '',
  notes_heart text DEFAULT '',
  notes_base text DEFAULT '',
  longevity text DEFAULT '',
  image_url text DEFAULT '',
  in_stock boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS store_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  store_title text NOT NULL DEFAULT 'متجر دار العطر',
  primary_color text NOT NULL DEFAULT '#8B5E3C',
  accent_color text NOT NULL DEFAULT '#C6A15B',
  hero_title text NOT NULL DEFAULT 'دار العطر',
  hero_image text NOT NULL DEFAULT 'https://images.pexels.com/photos/37127787/pexels-photo-37127787.jpeg?auto=compress&cs=tinysrgb&w=1600',
  whatsapp_number text NOT NULL DEFAULT '212600000000',
  instagram_url text NOT NULL DEFAULT '',
  tiktok_url text NOT NULL DEFAULT '',
  shipping_fee numeric(10,2) NOT NULL DEFAULT 30,
  facebook_pixel_id text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON products TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON store_settings TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_products" ON products;
CREATE POLICY "public_read_products" ON products
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_products" ON products;
CREATE POLICY "public_insert_products" ON products
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_products" ON products;
CREATE POLICY "public_update_products" ON products
FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_delete_products" ON products;
CREATE POLICY "public_delete_products" ON products
FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_settings" ON store_settings;
CREATE POLICY "public_read_settings" ON store_settings
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_settings" ON store_settings;
CREATE POLICY "public_insert_settings" ON store_settings
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_settings" ON store_settings;
CREATE POLICY "public_update_settings" ON store_settings
FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_delete_settings" ON store_settings;
CREATE POLICY "public_delete_settings" ON store_settings
FOR DELETE TO anon, authenticated USING (true);

INSERT INTO store_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

INSERT INTO products (name_ar, name_fr, size_ml, price, old_price, badge, season, notes_top, notes_heart, notes_base, longevity, image_url, in_stock, sort_order) VALUES
('عود ملكي', 'Oud Royal', 100, 349, 449, 'best_seller', 'winter', 'زعفران، برغموت', 'عود كمبودي، ورد طائفي', 'عنبر، مسك أبيض', 'ثبات قوي يدوم أكثر من 12 ساعة', 'https://images.pexels.com/photos/30618765/pexels-photo-30618765.jpeg?auto=compress&cs=tinysrgb&w=600', true, 1),
('روز باريس', 'Rose de Paris', 50, 229, null, 'new', 'summer', 'ليتشي، توت بري', 'ورد دمشقي، فاوانيا', 'مسك، خشب الأرز', 'ثبات متوسط إلى قوي حتى 8 ساعات', 'https://images.pexels.com/photos/13662407/pexels-photo-13662407.jpeg?auto=compress&cs=tinysrgb&w=600', true, 2),
('باك العطور الفاخرة 3×50مل', 'Pack Luxe 3×50ml', 150, 599, 749, 'pack', 'all', 'حسب العطور المختارة', 'حسب العطور المختارة', 'حسب العطور المختارة', 'ثبات قوي لكل عطر في الباك', 'https://images.pexels.com/photos/10924522/pexels-photo-10924522.jpeg?auto=compress&cs=tinysrgb&w=600', true, 3),
('مسك أبيض', 'Musc Blanc', 100, 279, null, null, 'all', 'حلوى الليمون', 'ياسمين، زهر البرتقال', 'مسك أبيض، فانيليا', 'ثبات ناعم يدوم حوالي 10 ساعات', 'https://images.pexels.com/photos/8624586/pexels-photo-8624586.jpeg?auto=compress&cs=tinysrgb&w=600', true, 4),
('أمبر نوير', 'Ambre Noir', 50, 319, 379, 'best_seller', 'winter', 'فلفل وردي، هيل', 'لاتافا، جلد', 'عنبر، باتشولي', 'ثبات قوي جداً يدوم طوال اليوم', 'https://images.pexels.com/photos/21008941/pexels-photo-21008941.jpeg?auto=compress&cs=tinysrgb&w=600', false, 5),
('فانيلا سوليي', 'Vanille Soleil', 100, 259, null, 'new', 'summer', 'مانجو، برتقال', 'زهر الليمون، يلانغ يلانغ', 'فانيليا بوربون، كوكب', 'ثبات منعش يدوم حتى 7 ساعات', 'https://images.pexels.com/photos/39824913/pexels-photo-39824913.jpeg?auto=compress&cs=tinysrgb&w=600', true, 6);
