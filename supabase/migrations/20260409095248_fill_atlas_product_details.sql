/*
  # Fill Atlas 6000 AC product detail data

  1. Updated Fields
    - `technical_data` - Full technical specifications table
    - `datasheet_highlights` - Datasheet summary highlights
    - `models_info` - Model series and variants
    - `key_features` - Key feature pairs for detail page
    - `tags` - Feature tags
    - `quote` - Marketing quote
    - `sku` - Product SKU
    - `gallery_urls` - Product gallery images

  2. Product: CoNow Atlas 6000 AC
    - AC-coupled whole-home energy storage
    - 6.14 kWh LiFePO4 capacity, expandable to 30 kWh
    - 6000W continuous output
*/

UPDATE products SET
  sku = 'ATLAS-6000-AC',
  gallery_urls = ARRAY['/拼图2.png', '/拼图3.png', '/拼图4.jpg', '/拼图5.png', '/拼图6.png'],
  tags = ARRAY['AC-Coupled', 'Whole-Home', 'Expandable', 'LiFePO4', 'Hybrid Inverter', 'App Monitoring'],
  quote = 'Power your entire home with confidence. The Atlas 6000 AC delivers independence at scale.',
  key_features = '[
    {"label": "6.14 kWh Capacity", "desc": "High-density LiFePO4 battery stores enough energy for a full day of household use"},
    {"label": "6000W Continuous", "desc": "Powers your entire home including high-demand appliances like AC and heating"},
    {"label": "Expandable to 30 kWh", "desc": "Modular design lets you add capacity as your energy needs grow"},
    {"label": "8000+ Cycles", "desc": "Over 8000 charge cycles at 80% DoD — built to last for decades"}
  ]'::jsonb,
  models_info = '{
    "model_series": "ATLAS-6000",
    "variants": ["ATLAS-6000-AC-EU", "ATLAS-6000-AC-3P", "ATLAS-6000-AC-UK"]
  }'::jsonb,
  technical_data = '[
    {"label": "BATTERY: CAPACITY", "value": "6.14 kWh (usable) | Expandable up to 30 kWh"},
    {"label": "BATTERY: VOLTAGE RANGE", "value": "48 V - 57.6 V"},
    {"label": "BATTERY: NOMINAL VALUES", "value": "51.2 V / 120 Ah"},
    {"label": "BATTERY TYPE", "value": "LiFePO4 (Lithium Iron Phosphate)"},
    {"label": "LIFE CYCLE", "value": "> 8000 (25 °C, 80% DoD)"},
    {"label": "AC OUTPUT", "value": "6000 W continuous"},
    {"label": "AC OUTPUT VOLTAGE", "value": "220-240 VAC | 50 Hz"},
    {"label": "INVERTER", "value": "Integrated hybrid bidirectional inverter | 3000 W"},
    {"label": "BACKUP/EPS", "value": "Automatic switching < 10 ms | Full home backup"},
    {"label": "EXPANSION", "value": "Modular battery packs up to 30 kWh total"},
    {"label": "PROTECTION", "value": "IP65 | Advanced thermal management"},
    {"label": "COMMUNICATION", "value": "Wi-Fi | Ethernet | App & Web Dashboard"},
    {"label": "NOISE LEVEL", "value": "< 30 dB"},
    {"label": "WEIGHT", "value": "68 kg"},
    {"label": "DIMENSIONS", "value": "580 x 500 x 200 mm"},
    {"label": "OPERATING TEMPERATURE", "value": "-10 °C to 50 °C"},
    {"label": "EFFICIENCY", "value": "Round-trip 96%"},
    {"label": "CERTIFICATIONS", "value": "CE, TÜV, UN38.3, IEC 62619"}
  ]'::jsonb,
  datasheet_highlights = '[
    {"label": "Capacity", "value": "6.14 kWh usable", "extra": "Expandable up to 30 kWh with modular battery packs"},
    {"label": "Battery type", "value": "LiFePO4", "extra": "Life cycle: > 8000 cycles (25 °C, 80% DoD)"},
    {"label": "AC Output", "value": "6000 W continuous", "extra": "Hybrid inverter: 3000 W bidirectional"},
    {"label": "Backup/EPS", "value": "Automatic switching < 10 ms", "extra": "Full home backup capable"},
    {"label": "Protection", "value": "IP65", "extra": "Advanced thermal management for all-weather use"},
    {"label": "Communication", "value": "Wi-Fi | Ethernet | App & Web Dashboard"},
    {"label": "Noise Level", "value": "< 30 dB"},
    {"label": "Efficiency", "value": "Round-trip 96%"},
    {"label": "Certifications", "value": "CE, TÜV, UN38.3, IEC 62619"},
    {"label": "Dimensions", "value": "580 x 500 x 200 mm", "extra": "Weight: 68 kg"}
  ]'::jsonb
WHERE slug = 'atlas-6000-ac';