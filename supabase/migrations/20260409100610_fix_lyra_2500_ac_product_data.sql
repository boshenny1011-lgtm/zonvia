/*
  # Fix Lyra 2500 AC product data with correct specifications

  1. Corrected Fields
    - `weight_kg`: 35 -> 28 kg
    - `dimensions`: 450x400x180 -> 260x440x252 mm (W x H x D)
    - `power_output_w`: remains 1500
    - `description`: updated to match one-pager positioning
    - `quote`: updated to match official copy
    - `highlights`: rewritten from one-pager Brief Overview
    - `key_features`: rewritten to match 4 key selling points
    - `tags`: updated to reflect correct feature set
    - `specs`: corrected IP65, -20~55C temperature range
    - `technical_data`: fully rewritten with correct specs from one-pager
    - `datasheet_highlights`: fully rewritten with correct specs
    - `short_label`: updated to "Plug-in Balcony Energy Storage"

  2. Key Corrections
    - IP protection: IP54 -> IP65
    - Operating temperature: -10~45C -> -20~55C
    - Weight: 35kg -> 28kg
    - Dimensions: 450x400x180 -> 260x440x252 mm
    - Output voltage: 220-240VAC -> 230V / 50Hz
    - Added on-grid AC output: 800W (Max. 1500W)
    - Added parallel specs: 5120Wh / 2400W off-grid
    - Charging: 0-80% SoC in 90 minutes

  3. Important Notes
    - Only updates the Lyra 2500 AC product (slug = 'lyra-2500-ac')
    - No destructive operations
*/

UPDATE products SET
  weight_kg = 28.00,
  dimensions = '260 × 440 × 252 mm (W × H × D)',
  description = 'Compact AC-coupled plug-in energy storage with fast backup, microinverter compatibility, and intelligent home energy control. Designed for balconies, apartments, and easy retrofit to existing solar systems.',
  short_label = 'Plug-in Balcony Energy Storage',
  tagline = 'AC-Coupled Plug-in Balcony Energy Storage',
  quote = 'Compact plug-in energy storage with fast backup, microinverter compatibility, and intelligent home energy control.',
  highlights = ARRAY[
    'AC-coupled design for easy retrofit to existing solar systems',
    '2560Wh capacity with stackable expansion to 5120Wh',
    '1500W continuous AC output, 3000W peak for high-power appliances',
    '10ms seamless backup power switching (UPS function)',
    '100% microinverter compatible — works with all major brands',
    'Compact A4-size footprint, only 28kg',
    'IP65 rated for indoor and outdoor installation',
    'Smart AI energy management with dynamic tariff support (800+ providers)',
    '>6000 cycle LiFePO4 battery with 10-year warranty'
  ],
  key_features = '[
    {"label": "2560Wh Compact Storage", "desc": "LiFePO4 battery with stackable parallel expansion up to 5120Wh for growing energy needs"},
    {"label": "1500W / 3000W Peak", "desc": "On-grid 800W (max 1500W), off-grid 1500W continuous (2400W parallel), 3000W peak output"},
    {"label": "10ms UPS Backup", "desc": "Emergency backup power switching in under 10ms keeps critical appliances running during outages"},
    {"label": "Plug-in Retrofit", "desc": "100% microinverter compatible, A4-size footprint, installs anywhere without rewiring"}
  ]'::jsonb,
  tags = ARRAY['Plug & Play', 'Microinverter Compatible', 'LiFePO4', 'IP65', 'AC-Coupled', 'Balcony Storage', 'Smart AI', 'Dynamic Tariff'],
  specs = '{
    "Chemistry": "LiFePO4",
    "Efficiency": "95% round-trip",
    "Certifications": "CE, TÜV",
    "Operating Temperature": "-20°C to 55°C",
    "Ingress Protection": "IP65"
  }'::jsonb,
  technical_data = '[
    {"label": "BATTERY CAPACITY", "value": "2560 Wh (2.56 kWh) | 5120 Wh in parallel"},
    {"label": "BATTERY TYPE", "value": "LiFePO4"},
    {"label": "LIFE CYCLE", "value": "> 6000 cycles (25 °C)"},
    {"label": "AC OUTPUT (ON-GRID)", "value": "800 W (Max. 1500 W)"},
    {"label": "AC OUTPUT (OFF-GRID)", "value": "1500 W | 2400 W in parallel"},
    {"label": "PEAK AC OUTPUT", "value": "3000 W"},
    {"label": "OUTPUT VOLTAGE / FREQUENCY", "value": "230 V / 50 Hz"},
    {"label": "BACKUP / UPS", "value": "Switching time < 10 ms"},
    {"label": "CHARGING", "value": "0–80% SoC in 90 minutes"},
    {"label": "MICROINVERTER COMPATIBLE", "value": "100% — all major brands"},
    {"label": "INGRESS PROTECTION", "value": "IP65"},
    {"label": "OPERATING TEMPERATURE", "value": "-20 °C to 55 °C"},
    {"label": "DIMENSIONS (W × H × D)", "value": "260 × 440 × 252 mm"},
    {"label": "WEIGHT", "value": "28 kg"},
    {"label": "WARRANTY", "value": "10 years"},
    {"label": "EFFICIENCY", "value": "Round-trip 95%"},
    {"label": "SMART FEATURES", "value": "Smart AI | Self-Powered | Manual ToU | Dynamic Tariff (800+ providers)"},
    {"label": "CONNECTIVITY", "value": "Wi-Fi | App Control | Tuya Compatible"}
  ]'::jsonb,
  datasheet_highlights = '[
    {"label": "Capacity", "value": "2560 Wh (2.56 kWh)", "extra": "5120 Wh in parallel"},
    {"label": "Battery Type", "value": "LiFePO4", "extra": "> 6000 cycles (25 °C)"},
    {"label": "AC Output (On-Grid)", "value": "800 W (Max. 1500 W)"},
    {"label": "AC Output (Off-Grid)", "value": "1500 W continuous", "extra": "Peak: 3000 W | 2400 W parallel"},
    {"label": "Backup / UPS", "value": "< 10 ms switching"},
    {"label": "Charging Speed", "value": "0–80% in 90 min"},
    {"label": "Compatibility", "value": "100% microinverter compatible", "extra": "Plug-in retrofit"},
    {"label": "Protection", "value": "IP65", "extra": "-20 °C to 55 °C"},
    {"label": "Smart Features", "value": "AI + Dynamic Tariff", "extra": "800+ energy providers"},
    {"label": "Dimensions", "value": "260 × 440 × 252 mm", "extra": "Weight: 28 kg"},
    {"label": "Warranty", "value": "10 years"}
  ]'::jsonb
WHERE slug = 'lyra-2500-ac';
