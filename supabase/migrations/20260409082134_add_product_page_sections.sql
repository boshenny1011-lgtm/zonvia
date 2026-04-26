/*
  # Add product page sections field

  1. Modified Tables
    - `products`
      - `page_sections` (jsonb) - Full page content sections for rich product detail pages
      - `short_label` (text) - Short label/tagline like "All-in-one AI-Powered Micro ESS"

  2. Important Notes
    - Nullable for backwards compatibility
    - Stores structured section data as JSON array
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'page_sections'
  ) THEN
    ALTER TABLE products ADD COLUMN page_sections jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'short_label'
  ) THEN
    ALTER TABLE products ADD COLUMN short_label text;
  END IF;
END $$;