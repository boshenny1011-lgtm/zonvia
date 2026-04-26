/*
  # Add visible column and hide Atlas 6000 AC

  1. Modified Tables
    - `products`
      - Added `visible` (boolean, default true) - controls whether product appears in shop listing

  2. Changes
    - Atlas 6000 AC product is set to visible = false (hidden from shop)
    - All other products remain visible by default

  3. Important Notes
    - No data is deleted; Atlas product remains in database but is hidden from public views
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'visible'
  ) THEN
    ALTER TABLE products ADD COLUMN visible boolean DEFAULT true;
  END IF;
END $$;

UPDATE products SET visible = false WHERE slug = 'atlas-6000-ac';
