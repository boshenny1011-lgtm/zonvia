/*
  # Update Lyra 2500 AC product details

  1. Modified Tables
    - `products` (lyra-2500-ac row)
      - `short_label` updated to "AC-Coupled Plug-in Balcony Energy Storage"
      - `description` updated with full hero description
      - `highlights` updated with 8 hero highlights
      - `key_features` updated with 4 key features
      - `quote` updated with hero subtitle

  2. Important Notes
    - Only modifies the lyra-2500-ac product
    - No schema changes, data update only
*/

UPDATE products SET
  short_label = 'AC-Coupled Plug-in Balcony Energy Storage',
  quote = 'Compact plug-in home storage with fast backup, microinverter compatibility, and intelligent energy control.',
  description = 'Lyra 2500 AC is a compact AC-coupled balcony energy storage system designed for simple retrofit and everyday home use. It combines plug-in installation, fast backup support, dynamic tariff intelligence, and a highly space-efficient form factor in one lightweight storage solution.',
  highlights = ARRAY[
    '2560Wh compact storage',
    '1500W output, 3000W peak',
    '10ms UPS seamless backup',
    'Plug-in retrofit',
    'Parallel up to 5120Wh / 2400W',
    '100% microinverter compatible',
    'A4-size footprint',
    'Dynamic tariff ready'
  ],
  key_features = '[
    {"label": "2560Wh Capacity", "desc": "High-density energy in a compact A4-size footprint with dimensions of 260 x 440 x 252 mm"},
    {"label": "1500W / 3000W Peak", "desc": "800W on-grid output (max 1500W) and 1500W off-grid output with 3000W peak power"},
    {"label": "10ms UPS Backup", "desc": "Ultra-fast backup switching keeps critical loads running with minimal interruption"},
    {"label": "Parallel Expansion", "desc": "Two units in parallel for 5120Wh capacity and 2400W output for easy scaling"}
  ]'::jsonb,
  updated_at = now()
WHERE slug = 'lyra-2500-ac';
