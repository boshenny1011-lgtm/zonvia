/*
  # Add product detail display fields

  1. Modified Tables
    - `products`
      - `sku` (text) - Product SKU code
      - `rating` (numeric) - Average star rating
      - `review_count` (integer) - Number of reviews
      - `tags` (text[]) - Feature tags like WiFi, App Control
      - `quote` (text) - Marketing quote for detail page
      - `key_features` (jsonb) - Key-value feature pairs for detail display

  2. Important Notes
    - All fields are nullable for backwards compatibility
    - Existing products are unaffected
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'sku'
  ) THEN
    ALTER TABLE products ADD COLUMN sku text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'rating'
  ) THEN
    ALTER TABLE products ADD COLUMN rating numeric DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'review_count'
  ) THEN
    ALTER TABLE products ADD COLUMN review_count integer DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'tags'
  ) THEN
    ALTER TABLE products ADD COLUMN tags text[];
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'quote'
  ) THEN
    ALTER TABLE products ADD COLUMN quote text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'key_features'
  ) THEN
    ALTER TABLE products ADD COLUMN key_features jsonb;
  END IF;
END $$;