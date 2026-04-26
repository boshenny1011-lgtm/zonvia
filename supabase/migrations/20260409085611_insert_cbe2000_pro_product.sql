/*
  # Insert CBE2000 Pro product and Battery Storage category

  1. New Data
    - Insert `Battery Storage` category
    - Insert `CBE2000 Pro` product with full datasheet details
    - Includes models_info, technical_data, and datasheet_highlights

  2. Product Details
    - Stackable all-in-one storage with PV input, grid-tied, backup/EPS
    - 2048 Wh capacity, expandable to 12,288 Wh
    - LiFePO4 chemistry, 6000+ cycles
    - Model series CME03-2BS204
*/

INSERT INTO categories (id, name, slug, description, display_order)
VALUES (
  '99ec5e10-b8b6-4558-8a7d-07806a88da39',
  'Battery Storage',
  'battery-storage',
  'Home battery storage systems for energy independence',
  1
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (
  category_id, name, slug, tagline, description, price, original_price,
  image_url, gallery_urls, capacity_kwh, power_output_w, weight_kg, dimensions,
  warranty_years, in_stock, featured, highlights, specs,
  short_label, models_info, technical_data, datasheet_highlights
) VALUES (
  '99ec5e10-b8b6-4558-8a7d-07806a88da39',
  'CBE2000 Pro',
  'cbe-2000-pro',
  'Stackable All-in-One Storage',
  'Stackable all-in-one storage system with PV input, grid-tied operation and backup/EPS function.',
  1899.00,
  2199.00,
  '/CBE(1).png',
  ARRAY['/CBE(2).png', '/CBE(3).png', '/CBE（4）.png', '/CBE（5）.png'],
  2.048,
  800,
  NULL,
  NULL,
  10,
  true,
  true,
  ARRAY[
    'LiFePO4 battery with 6000+ cycle life',
    'Expandable up to 5x expansion batteries (12,288 Wh total)',
    '4x MPPT solar inputs, 650W each',
    'Grid-tied 800W AC output',
    'Backup/EPS with < 10ms switching',
    'IP65 protection, natural convection cooling',
    'Wi-Fi, Bluetooth LE, Ethernet, RS485 connectivity'
  ],
  '{"Chemistry": "LiFePO4", "Certifications": "IP65", "Communication": "Wi-Fi, Bluetooth LE, Ethernet, RS485"}'::jsonb,
  'All-in-One Stackable Storage System',
  '{
    "model_series": "CME03-2BS204",
    "variants": ["CME03-2BS204", "CME03-2BS204-07", "CME03-2BS204-08", "CME03-2BS204-19"]
  }'::jsonb,
  '[
    {"label": "BATTERY: CAPACITY", "value": "Host 2048 Wh | Expansion: max. 5x2048 Wh | Total max. 12,288 Wh"},
    {"label": "BATTERY: VOLTAGE RANGE", "value": "43.2 V - 57.6 V"},
    {"label": "BATTERY: NOMINAL VALUES", "value": "51.2 V / 40 Ah"},
    {"label": "BATTERY TYPE", "value": "LiFePO4"},
    {"label": "LIFE CYCLE", "value": "> 6000 (25 °C)"},
    {"label": "PV INPUT", "value": "4x650 W | 4 MPPT"},
    {"label": "PV VOLTAGE", "value": "16-60 V"},
    {"label": "MAX. PV CURRENT", "value": "16±0.5 A"},
    {"label": "GRID-TIED: AC OUTPUT", "value": "800 W | 176-264 VAC | 50 Hz"},
    {"label": "BACKUP/EPS", "value": "Switching time < 10 ms | Peak: 200% for 2s"},
    {"label": "PROTECTION", "value": "IP65 | Natural convection cooling"},
    {"label": "COMMUNICATION", "value": "Wi-Fi & Bluetooth LE; Ethernet; RS485"},
    {"label": "EFFICIENCY", "value": "Max. Output 94.8% | MPPT 99.5% | Battery Charge 94.5%"}
  ]'::jsonb,
  '[
    {"label": "Capacity (Host)", "value": "2048 Wh"},
    {"label": "Expandable", "value": "up to 5x expansion battery a 2048 Wh (Total capacity max. 12,288 Wh)"},
    {"label": "Battery type", "value": "LiFePO4", "extra": "Life cycle: > 6000 cycles (25 °C)"},
    {"label": "PV Input", "value": "4x650 W", "extra": "MPPT: 4"},
    {"label": "PV Voltage", "value": "16-60 V", "extra": "Max. PV Current: 16±0.5 A"},
    {"label": "Grid-tied", "value": "AC output power 800 W", "extra": "Voltage range: 176-264 VAC | Frequency: 50 Hz"},
    {"label": "Backup/EPS", "value": "Switching time < 10 ms", "extra": "Backup Peak: 200% for 2 s"},
    {"label": "Protection", "value": "IP65", "extra": "Cooling: natural convection"},
    {"label": "Communication", "value": "Wi-Fi & Bluetooth LE; Ethernet; RS485"},
    {"label": "Efficiency", "value": "Max. Output 94.8% | MPPT 99.5% | Battery Charge 94.5%"}
  ]'::jsonb
)
ON CONFLICT (slug) DO NOTHING;