/*
  # Insert Atlas 6000 AC product with final data

  1. New Data
    - CoNow Atlas 6000 AC with all corrected specs and page sections
    - Set to visible = false (hidden from shop)
*/

INSERT INTO products (
  category_id, name, slug, tagline, description, price, original_price,
  image_url, gallery_urls, capacity_kwh, power_output_w, weight_kg, dimensions,
  warranty_years, in_stock, featured, highlights, specs,
  sku, tags, quote, key_features,
  short_label, models_info, technical_data, datasheet_highlights, page_sections, visible
) VALUES (
  '99ec5e10-b8b6-4558-8a7d-07806a88da39',
  'CoNow Atlas 6000 AC',
  'atlas-6000-ac',
  'AC-Coupled Plug-and-Play Home Energy Storage',
  'AC-coupled plug-and-play home energy storage designed for seamless retrofit to existing solar systems. Features a 3000W bidirectional inverter, expandable capacity up to 18kWh, and Smart AI HEMS for intelligent energy management.',
  2799.00,
  3199.00,
  '/dd447ad1f426c34507f974b8be3fe0cc_(产品场景布置)_(1).jpg',
  ARRAY['/dd447ad1f426c34507f974b8be3fe0cc_(产品场景布置)_(1).jpg'],
  6.00,
  3000,
  60.00,
  '800 × 315 × 236 mm',
  10,
  true,
  true,
  ARRAY[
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
  '{
    "Chemistry": "LiFePO4",
    "Max Output Efficiency": "≥94.8%",
    "Battery Charge Efficiency": "≥94.5%",
    "Operating Temperature": "-30°C to +55°C",
    "Ingress Protection": "IP65"
  }'::jsonb,
  'ATLAS-6000-AC',
  ARRAY['AC-Coupled', 'Retrofit', 'LiFePO4', 'IP65', 'Microinverter Compatible', 'Smart AI HEMS', 'Expandable', 'Backup Ready'],
  'Built for smarter solar upgrades — AC-coupled retrofit simplicity with expandable storage and intelligent energy control.',
  '[
    {"label": "6kWh Expandable to 18kWh", "desc": "Start with 6kWh per unit and expand up to 18kWh in parallel for growing household energy needs"},
    {"label": "3000W Bidirectional Inverter", "desc": "Rated 800W / Max 3000W on-grid output with 4500W peak backup power for 3 seconds"},
    {"label": "AC-Coupled Retrofit", "desc": "Designed for seamless upgrade of existing solar systems — true plug-and-play with no complex rewiring required"},
    {"label": "Smart AI HEMS", "desc": "Intelligent energy management via Conow with peak tariff optimization and excess solar storage for nighttime use"}
  ]'::jsonb,
  'AC-Coupled Home Energy Storage',
  '{
    "model_series": "ATLAS-6000",
    "variants": ["ATLAS-6000-AC-EU", "ATLAS-6000-AC-3P", "ATLAS-6000-AC-UK"]
  }'::jsonb,
  '[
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
  '[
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
  ]'::jsonb,
  '[
    {
      "type": "key_features",
      "title": "Built for Smarter Solar Upgrades",
      "features": [
        {"title": "AC-coupled retrofit simplicity", "desc": "Atlas 6000 AC is specifically designed to upgrade existing solar systems without requiring complex rewiring, making it a strong fit for retrofit scenarios."},
        {"title": "Strong inverter performance", "desc": "The system includes a 3000W bidirectional inverter, supporting both charging and discharging as part of a home energy workflow."},
        {"title": "Expandable storage capacity", "desc": "A single unit starts at 6kWh, and the system can expand up to 18kWh in parallel for households with growing storage needs."},
        {"title": "Microinverter compatibility", "desc": "The datasheet explicitly states 100% compatibility with all micro-inverters, making Atlas a natural fit for homes already using microinverter-based solar systems."}
      ]
    },
    {
      "type": "why_standout",
      "title": "Why Atlas 6000 AC",
      "points": [
        {"title": "Designed for existing solar systems", "desc": "Atlas is not framed as a generic battery. It is clearly positioned as an AC-coupled system for seamlessly upgrading existing solar installations."},
        {"title": "True plug-and-play installation", "desc": "The datasheet emphasizes plug and play deployment and specifically notes that no complex rewiring is required."},
        {"title": "Smarter energy use with AI HEMS", "desc": "Atlas includes Smart AI HEMS via Conow, supporting better storage control and improved use of excess solar energy through the day and night."},
        {"title": "Backup-ready home energy security", "desc": "Atlas is built not only for self-consumption and tariff shifting, but also for reliable backup power capability during outages."}
      ]
    },
    {
      "type": "smart_energy",
      "title": "Smart AI HEMS Integration",
      "body": "The datasheet highlights Smart AI HEMS via Conow as a core part of the Atlas 6000 AC value proposition. The system is designed to store excess solar generation and shift usage toward peak tariff periods or nighttime demand, helping users make better use of self-generated power while improving household energy independence.",
      "bullets": ["AI HEMS via Conow", "Better use of excess solar energy", "Peak tariff optimization", "Nighttime energy usage support", "Energy independence for homeowners"]
    },
    {
      "type": "reliability",
      "title": "Reliable, Durable, and Home-Ready",
      "bullets": ["LiFePO4 battery", ">6000 life cycles", "IP65 ingress rating", "10-year warranty", "Natural convection cooling", "Heating film for low-temp storage"],
      "body": "Atlas 6000 AC is designed for long-life residential deployment with durable battery chemistry, weather-ready protection, and passive cooling. The datasheet also notes a heating film in the storage temperature range specification, supporting broader operating resilience."
    },
    {
      "type": "backup_performance",
      "title": "Backup-Ready Output Performance",
      "points": [
        {"title": "Rated output", "desc": "The datasheet lists rated 800W output and maximum 3000W output."},
        {"title": "Peak backup support", "desc": "Backup output peak is listed as 4500W for 3 seconds, supporting short bursts of higher-demand loads."},
        {"title": "Fast switching", "desc": "EPS switching time is given as ≤10 ms, positioning Atlas for fast backup transition."},
        {"title": "AC compatibility", "desc": "Output voltage range is listed as 220/230/240 VAC, with 50 Hz AC frequency."}
      ]
    },
    {
      "type": "tech_snapshot",
      "title": "Performance Snapshot",
      "groups": [
        {"group": "Battery Data", "rows": [{"label": "Single-unit capacity", "value": "6 kWh"}, {"label": "Max parallel-unit capacity", "value": "18 kWh"}, {"label": "Voltage range", "value": "15.0 V – 21.9 V"}, {"label": "Rated voltage / capacity", "value": "19.2 V / 314 Ah"}, {"label": "Battery type", "value": "LiFePO4"}, {"label": "Life cycle", "value": ">6000 (25°C)"}]},
        {"group": "AC Input / Output (On-Grid)", "rows": [{"label": "Input power", "value": "Max. 3000 W"}, {"label": "Output power", "value": "Rated 800 W; Max. 3000 W"}, {"label": "Output voltage range", "value": "220 / 230 / 240 VAC"}, {"label": "AC frequency", "value": "50 Hz"}, {"label": "Max input current", "value": "13.6 A"}, {"label": "Power factor", "value": "0.8 lagging – 0.8 leading"}, {"label": "Rated output power", "value": "3000 W"}, {"label": "AC output current", "value": "Max. 13.6 A"}]},
        {"group": "Backup (Off-Grid)", "rows": [{"label": "Output voltage / frequency", "value": "220 / 230 VAC, 50 Hz"}, {"label": "Backup output peak", "value": "4500 W (3s)"}, {"label": "EPS switching time", "value": "≤10 ms"}]},
        {"group": "Communication", "rows": [{"label": "Wireless", "value": "Wi-Fi & Bluetooth LE"}, {"label": "Wired", "value": "RS485, LAN"}]},
        {"group": "General Parameters", "rows": [{"label": "Storage temperature", "value": "-20°C to +50°C (contains heating film)"}, {"label": "Operating temperature", "value": "-30°C to +55°C"}, {"label": "Operating humidity", "value": "≤85% RH (non-condensation)"}, {"label": "Storage humidity", "value": "10% – 85% RH (non-condensation)"}, {"label": "Ingress rating", "value": "IP65"}, {"label": "Cooling mode", "value": "Natural convection"}, {"label": "Dimensions", "value": "800 × 315 × 236 mm"}, {"label": "Net weight", "value": "Approx. 60 kg"}, {"label": "Warranty", "value": "10 years"}]},
        {"group": "Efficiency", "rows": [{"label": "Max output efficiency", "value": "≥94.8%"}, {"label": "Battery charge efficiency", "value": "≥94.5%"}]}
      ]
    },
    {
      "type": "use_cases",
      "title": "Ideal for Solar Upgrades and Home Energy Independence",
      "cards": ["Existing solar system upgrades", "AC-coupled retrofit projects", "Homeowners wanting backup support", "Homes using microinverter-based solar", "Households seeking expandable energy storage"],
      "body": "Atlas 6000 AC is best positioned for homeowners who already have solar and want to add storage without rebuilding their system from scratch. It combines retrofit simplicity, backup readiness, and expandable capacity in a system designed for practical everyday energy use."
    },
    {
      "type": "cta",
      "title": "Upgrade Your Existing Solar with Smarter Storage",
      "body": "Explore how Atlas 6000 AC can help you add plug-and-play storage, backup power, and expandable energy control to your current solar system.",
      "buttons": ["Request Pricing", "Talk to Our Team", "Compare Storage Options"]
    }
  ]'::jsonb,
  false
)
ON CONFLICT (slug) DO NOTHING;