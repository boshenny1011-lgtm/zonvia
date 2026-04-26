/*
  # Insert categories

  1. New Data
    - Battery Storage category
    - Solar Kits category
*/

INSERT INTO categories (id, name, slug, description, image_url, display_order)
VALUES (
  '99ec5e10-b8b6-4558-8a7d-07806a88da39',
  'Battery Storage',
  'battery-storage',
  'Home battery storage systems for energy independence',
  NULL,
  1
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO categories (id, name, slug, description, image_url, display_order)
VALUES (
  'b2a1c3d4-e5f6-7890-abcd-ef1234567890',
  'Solar Kits',
  'solar-kits',
  'Complete solar panel kits with microinverters — everything you need to start generating your own clean energy.',
  '/组合图1.png',
  2
)
ON CONFLICT (slug) DO NOTHING;