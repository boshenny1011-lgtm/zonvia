/*
  # Create Products and Categories Schema

  ## Overview
  This migration creates the schema for a battery/energy storage e-commerce store.
  Supports product catalog, categories, and specifications.

  ## New Tables
  
  ### categories
  - `id` (uuid, primary key) - Unique category identifier
  - `name` (text) - Category name (e.g., "Battery Storage Systems")
  - `slug` (text, unique) - URL-friendly identifier
  - `description` (text) - Category description
  - `image_url` (text, nullable) - Category image
  - `display_order` (integer) - Sort order for display
  - `created_at` (timestamptz) - Creation timestamp
  
  ### products
  - `id` (uuid, primary key) - Unique product identifier
  - `category_id` (uuid, foreign key) - Reference to category
  - `name` (text) - Product name
  - `slug` (text, unique) - URL-friendly identifier
  - `tagline` (text, nullable) - Short product tagline
  - `description` (text) - Full product description
  - `price` (numeric) - Product price in EUR
  - `original_price` (numeric, nullable) - Original price for discount display
  - `image_url` (text) - Main product image
  - `gallery_urls` (text[], nullable) - Additional product images
  - `capacity_kwh` (numeric, nullable) - Battery capacity in kWh
  - `power_output_w` (numeric, nullable) - Power output in watts
  - `weight_kg` (numeric, nullable) - Product weight
  - `dimensions` (text, nullable) - Product dimensions
  - `warranty_years` (integer) - Warranty period
  - `in_stock` (boolean) - Stock availability
  - `featured` (boolean) - Featured product flag
  - `highlights` (text[], nullable) - Product highlights/features
  - `specs` (jsonb, nullable) - Additional specifications
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  - Enable RLS on all tables
  - Public read access for products and categories
  - No public write access (admin-only via service role)
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  image_url text,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  tagline text,
  description text NOT NULL,
  price numeric(10, 2) NOT NULL,
  original_price numeric(10, 2),
  image_url text NOT NULL,
  gallery_urls text[],
  capacity_kwh numeric(6, 2),
  power_output_w integer,
  weight_kg numeric(6, 2),
  dimensions text,
  warranty_years integer DEFAULT 2,
  in_stock boolean DEFAULT true,
  featured boolean DEFAULT false,
  highlights text[],
  specs jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Public read access for categories
CREATE POLICY "Public can view categories"
  ON categories FOR SELECT
  TO anon
  USING (true);

-- Public read access for products
CREATE POLICY "Public can view products"
  ON products FOR SELECT
  TO anon
  USING (true);

-- Authenticated users can also read
CREATE POLICY "Authenticated can view categories"
  ON categories FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can view products"
  ON products FOR SELECT
  TO authenticated
  USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
