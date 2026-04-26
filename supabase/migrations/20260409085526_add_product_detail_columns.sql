/*
  # Add product detail display columns

  1. Modified Tables
    - `products`
      - `sku` (text) - Product SKU code
      - `rating` (numeric) - Average star rating
      - `review_count` (integer) - Number of reviews
      - `tags` (text[]) - Feature tags
      - `quote` (text) - Marketing quote for detail page
      - `key_features` (jsonb) - Key-value feature pairs
      - `short_label` (text) - Short product label/tagline
      - `page_sections` (jsonb) - Rich content sections
      - `models_info` (jsonb) - Model/variant information table
      - `technical_data` (jsonb) - Technical specifications table
      - `datasheet_highlights` (jsonb) - Structured highlights from datasheet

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

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'short_label'
  ) THEN
    ALTER TABLE products ADD COLUMN short_label text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'page_sections'
  ) THEN
    ALTER TABLE products ADD COLUMN page_sections jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'models_info'
  ) THEN
    ALTER TABLE products ADD COLUMN models_info jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'technical_data'
  ) THEN
    ALTER TABLE products ADD COLUMN technical_data jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'datasheet_highlights'
  ) THEN
    ALTER TABLE products ADD COLUMN datasheet_highlights jsonb;
  END IF;
END $$;