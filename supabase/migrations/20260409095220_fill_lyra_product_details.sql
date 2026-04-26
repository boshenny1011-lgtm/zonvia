/*
  # Fill Lyra 2500 AC product detail data

  1. Updated Fields
    - `technical_data` - Full technical specifications table
    - `datasheet_highlights` - Datasheet summary highlights
    - `models_info` - Model series and variants
    - `key_features` - Key feature pairs for detail page
    - `tags` - Feature tags
    - `quote` - Marketing quote
    - `sku` - Product SKU

  2. Product: CoNow Lyra 2500 AC
    - Plug-in balcony energy storage
    - 2560 Wh LiFePO4 capacity
    - 1500W continuous / 3000W peak output
*/

UPDATE products SET
  sku = 'LYRA-2500-AC',
  tags = ARRAY['Plug & Play', 'Microinverter Compatible', 'LiFePO4', 'Wi-Fi', 'App Control', 'Balcony Storage'],
  quote = 'The easiest way to start storing solar energy at home. Just plug in and go.',
  key_features = '[
    {"label": "2560 Wh Capacity", "desc": "LiFePO4 battery delivers reliable, long-lasting energy storage for daily use"},
    {"label": "1500W / 3000W Peak", "desc": "Continuous 1500W output with 3000W peak for demanding loads"},
    {"label": "Plug & Play", "desc": "No rewiring needed — plug into any standard outlet and start saving"},
    {"label": "10ms Backup", "desc": "Seamless switching keeps your essential devices running during outages"}
  ]'::jsonb,
  models_info = '{
    "model_series": "LYRA-2500",
    "variants": ["LYRA-2500-AC-EU", "LYRA-2500-AC-UK"]
  }'::jsonb,
  technical_data = '[
    {"label": "BATTERY: CAPACITY", "value": "2560 Wh (2.56 kWh)"},
    {"label": "BATTERY: VOLTAGE RANGE", "value": "48 V - 57.6 V"},
    {"label": "BATTERY: NOMINAL VALUES", "value": "51.2 V / 50 Ah"},
    {"label": "BATTERY TYPE", "value": "LiFePO4"},
    {"label": "LIFE CYCLE", "value": "> 6000 (25 °C, 80% DoD)"},
    {"label": "AC OUTPUT", "value": "1500 W continuous | 3000 W peak"},
    {"label": "AC OUTPUT VOLTAGE", "value": "220-240 VAC | 50 Hz"},
    {"label": "BACKUP/EPS", "value": "Switching time < 10 ms"},
    {"label": "MICROINVERTER COMPATIBLE", "value": "100% compatible with all major brands"},
    {"label": "PROTECTION", "value": "IP54 | Active cooling"},
    {"label": "COMMUNICATION", "value": "Wi-Fi | App Control"},
    {"label": "WEIGHT", "value": "35 kg"},
    {"label": "DIMENSIONS", "value": "450 x 400 x 180 mm"},
    {"label": "OPERATING TEMPERATURE", "value": "-10 °C to 45 °C"},
    {"label": "EFFICIENCY", "value": "Round-trip 95%"}
  ]'::jsonb,
  datasheet_highlights = '[
    {"label": "Capacity", "value": "2560 Wh (2.56 kWh)"},
    {"label": "Battery type", "value": "LiFePO4", "extra": "Life cycle: > 6000 cycles (25 °C)"},
    {"label": "AC Output", "value": "1500 W continuous", "extra": "Peak: 3000 W"},
    {"label": "Backup/EPS", "value": "Switching time < 10 ms"},
    {"label": "Compatibility", "value": "100% microinverter compatible", "extra": "Plug & play installation"},
    {"label": "Protection", "value": "IP54", "extra": "Active cooling"},
    {"label": "Communication", "value": "Wi-Fi | App Control"},
    {"label": "Efficiency", "value": "Round-trip 95%"},
    {"label": "Dimensions", "value": "450 x 400 x 180 mm", "extra": "Weight: 35 kg"}
  ]'::jsonb
WHERE slug = 'lyra-2500-ac';