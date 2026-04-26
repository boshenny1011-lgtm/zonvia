/*
  # Fix Atlas 6000 AC product data with correct specifications from datasheet

  1. Corrected Fields
    - `weight_kg`: 68 -> 60 kg (approx.)
    - `dimensions`: 580x500x200 -> 800x315x236 mm
    - `description`: updated to match AC-coupled retrofit positioning
    - `quote`: updated
    - `highlights`: rewritten from datasheet
    - `key_features`: rewritten — 6kWh capacity, 3000W inverter, 18kWh expandable, microinverter compatible
    - `tags`: updated
    - `technical_data`: fully rewritten with correct specs
    - `datasheet_highlights`: fully rewritten with correct specs

  2. Key Corrections from Datasheet
    - Capacity: 6.14kWh -> 6kWh single unit, 18kWh max parallel
    - Battery voltage: 48-57.6V -> 15.0-21.9V, rated 19.2V/314Ah
    - Output: 6000W continuous -> Rated 800W, Max 3000W
    - Life cycle: >8000 -> >6000
    - Backup peak: 4500W for 3s
    - EPS switching: ≤10ms
    - Weight: 68kg -> ~60kg
    - Dimensions: 580x500x200 -> 800x315x236 mm
    - Operating temp: -10~50 -> -30~55
    - Storage temp: -20~50 (with heating film)
    - Communication: added Bluetooth LE, RS485, LAN
    - Efficiency: 96% -> max output ≥94.8%, charge ≥94.5%
    - Cooling: natural convection

  3. Important Notes
    - Only updates atlas-6000-ac product
    - No destructive operations
*/

UPDATE products SET
  weight_kg = 60.00,
  dimensions = '800 × 315 × 236 mm',
  capacity_kwh = 6.00,
  power_output_w = 3000,
  description = 'AC-coupled plug-and-play home energy storage designed for seamless retrofit to existing solar systems. Features a 3000W bidirectional inverter, expandable capacity up to 18kWh, and Smart AI HEMS for intelligent energy management.',
  short_label = 'AC-Coupled Home Energy Storage',
  tagline = 'AC-Coupled Plug-and-Play Home Energy Storage',
  quote = 'Built for smarter solar upgrades — AC-coupled retrofit simplicity with expandable storage and intelligent energy control.',
  highlights = ARRAY[
    'AC-coupled design for easy retrofit to existing solar systems',
    '6kWh single unit, expandable up to 18kWh in parallel',
    '3000W bidirectional inverter for charging and discharging',
    '100% microinverter compatibility — works with all brands',
    'Rated 800W / Max 3000W on-grid output',
    '4500W backup peak (3s) with ≤10ms EPS switching',
    'Smart AI HEMS via Conow for intelligent energy management',
    'IP65 rated, natural convection cooling, heating film for cold storage',
    'LiFePO4 battery with >6000 cycles and 10-year warranty',
    '-30°C to +55°C operating temperature range'
  ],
  key_features = '[
    {"label": "6kWh Expandable to 18kWh", "desc": "Start with 6kWh per unit and expand up to 18kWh in parallel for growing household energy needs"},
    {"label": "3000W Bidirectional Inverter", "desc": "Rated 800W / Max 3000W on-grid output with 4500W peak backup power for 3 seconds"},
    {"label": "AC-Coupled Retrofit", "desc": "Designed for seamless upgrade of existing solar systems — true plug-and-play with no complex rewiring required"},
    {"label": "Smart AI HEMS", "desc": "Intelligent energy management via Conow with peak tariff optimization and excess solar storage for nighttime use"}
  ]'::jsonb,
  tags = ARRAY['AC-Coupled', 'Retrofit', 'LiFePO4', 'IP65', 'Microinverter Compatible', 'Smart AI HEMS', 'Expandable', 'Backup Ready'],
  specs = '{
    "Chemistry": "LiFePO4",
    "Max Output Efficiency": "≥94.8%",
    "Battery Charge Efficiency": "≥94.5%",
    "Operating Temperature": "-30°C to +55°C",
    "Ingress Protection": "IP65"
  }'::jsonb,
  technical_data = '[
    {"label": "BATTERY CAPACITY", "value": "6 kWh (single unit) | 18 kWh max (parallel)"},
    {"label": "BATTERY VOLTAGE RANGE", "value": "15.0 V – 21.9 V"},
    {"label": "RATED VOLTAGE / CAPACITY", "value": "19.2 V / 314 Ah"},
    {"label": "BATTERY TYPE", "value": "LiFePO4"},
    {"label": "LIFE CYCLE", "value": "> 6000 (25 °C)"},
    {"label": "AC INPUT POWER", "value": "Max. 3000 W"},
    {"label": "AC OUTPUT POWER (ON-GRID)", "value": "Rated 800 W; Max. 3000 W"},
    {"label": "OUTPUT VOLTAGE RANGE", "value": "220 / 230 / 240 VAC"},
    {"label": "AC FREQUENCY", "value": "50 Hz"},
    {"label": "MAX INPUT CURRENT", "value": "13.6 A"},
    {"label": "POWER FACTOR", "value": "0.8 lagging – 0.8 leading"},
    {"label": "RATED OUTPUT POWER", "value": "3000 W"},
    {"label": "AC OUTPUT CURRENT", "value": "Max. 13.6 A"},
    {"label": "BACKUP OUTPUT (OFF-GRID)", "value": "220 / 230 VAC, 50 Hz"},
    {"label": "BACKUP OUTPUT PEAK", "value": "4500 W (3s)"},
    {"label": "EPS SWITCHING TIME", "value": "≤ 10 ms"},
    {"label": "COMMUNICATION", "value": "Wi-Fi & Bluetooth LE | RS485 | LAN"},
    {"label": "STORAGE TEMPERATURE", "value": "-20 °C to +50 °C (contains heating film)"},
    {"label": "OPERATING TEMPERATURE", "value": "-30 °C to +55 °C"},
    {"label": "OPERATING HUMIDITY", "value": "≤ 85% RH (non-condensation)"},
    {"label": "INGRESS PROTECTION", "value": "IP65"},
    {"label": "COOLING MODE", "value": "Natural convection"},
    {"label": "DIMENSIONS", "value": "800 × 315 × 236 mm"},
    {"label": "NET WEIGHT", "value": "Approx. 60 kg"},
    {"label": "WARRANTY", "value": "10 years"},
    {"label": "MAX OUTPUT EFFICIENCY", "value": "≥ 94.8%"},
    {"label": "BATTERY CHARGE EFFICIENCY", "value": "≥ 94.5%"}
  ]'::jsonb,
  datasheet_highlights = '[
    {"label": "Capacity", "value": "6 kWh (single unit)", "extra": "Expandable up to 18 kWh in parallel"},
    {"label": "Battery Type", "value": "LiFePO4", "extra": "> 6000 cycles (25 °C)"},
    {"label": "Inverter", "value": "3000 W bidirectional"},
    {"label": "AC Output (On-Grid)", "value": "Rated 800 W; Max 3000 W"},
    {"label": "Backup (Off-Grid)", "value": "4500 W peak (3s)", "extra": "EPS switching ≤ 10 ms"},
    {"label": "AC Voltage / Frequency", "value": "220/230/240 VAC, 50 Hz"},
    {"label": "Communication", "value": "Wi-Fi, Bluetooth LE, RS485, LAN"},
    {"label": "Protection", "value": "IP65", "extra": "Natural convection cooling"},
    {"label": "Operating Temperature", "value": "-30 °C to +55 °C", "extra": "Storage: -20~50 °C (heating film)"},
    {"label": "Efficiency", "value": "Output ≥94.8%", "extra": "Charge ≥94.5%"},
    {"label": "Dimensions", "value": "800 × 315 × 236 mm", "extra": "Weight: ~60 kg"},
    {"label": "Warranty", "value": "10 years"}
  ]'::jsonb
WHERE slug = 'atlas-6000-ac';
