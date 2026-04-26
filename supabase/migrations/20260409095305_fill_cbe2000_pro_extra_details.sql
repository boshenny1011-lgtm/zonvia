/*
  # Fill CBE2000 Pro extra detail fields

  1. Updated Fields
    - `sku` - Product SKU code
    - `tags` - Feature tags for display
    - `quote` - Marketing quote
    - `key_features` - Key feature pairs for detail page

  2. Product: CBE2000 Pro
    - Stackable all-in-one storage with PV input
    - Already has technical_data, datasheet_highlights, models_info
    - Only filling the previously empty extra display fields
*/

UPDATE products SET
  sku = 'CME03-2BS204',
  tags = ARRAY['All-in-One', 'Stackable', 'LiFePO4', 'Grid-Tied', 'Backup/EPS', 'IP65', '4 MPPT'],
  quote = 'One system. Total energy control. Stack it, expand it, own your power.',
  key_features = '[
    {"label": "2048 Wh Host Battery", "desc": "Expandable up to 12,288 Wh with 5 additional expansion batteries"},
    {"label": "4x MPPT Solar Inputs", "desc": "Each channel supports up to 650W for maximum solar harvest"},
    {"label": "Grid-Tied 800W Output", "desc": "Feed excess solar back to the grid or power your home directly"},
    {"label": "< 10ms EPS Switching", "desc": "Seamless backup keeps critical loads running during power outages"}
  ]'::jsonb
WHERE slug = 'cbe-2000-pro';