/*
  # Insert Lyra 2500 AC product with final data

  1. New Data
    - CoNow Lyra 2500 AC product with all fields at final state
    - Includes corrected specs, page_sections, technical_data, etc.
*/

INSERT INTO products (
  category_id, name, slug, tagline, description, price, original_price,
  image_url, gallery_urls, capacity_kwh, power_output_w, weight_kg, dimensions,
  warranty_years, in_stock, featured, highlights, specs,
  sku, tags, quote, key_features,
  short_label, models_info, technical_data, datasheet_highlights, page_sections, visible
) VALUES (
  '99ec5e10-b8b6-4558-8a7d-07806a88da39',
  'CoNow Lyra 2500 AC',
  'lyra-2500-ac',
  'AC-Coupled Plug-in Balcony Energy Storage',
  'Lyra 2500 AC is a compact AC-coupled balcony energy storage system designed for simple retrofit and everyday home use. It combines plug-in installation, fast backup support, dynamic tariff intelligence, and a highly space-efficient form factor in one lightweight storage solution.',
  1299.00,
  1499.00,
  '/lyra_dpp1.jpg',
  ARRAY['/lyra_dpp1.jpg', '/lyra_dpp2.png', '/lyra_dpp3.png', '/lyra_dpp4.png', '/lyra_dpp5.png'],
  2.56,
  1500,
  28.00,
  '260 × 440 × 252 mm (W × H × D)',
  10,
  true,
  true,
  ARRAY[
    '2560Wh compact storage',
    '1500W output, 3000W peak',
    '10ms UPS seamless backup',
    'Plug-in retrofit',
    'Parallel up to 5120Wh / 2400W',
    '100% microinverter compatible',
    'A4-size footprint',
    'Dynamic tariff ready'
  ],
  '{
    "Chemistry": "LiFePO4",
    "Efficiency": "95% round-trip",
    "Certifications": "CE, TÜV",
    "Operating Temperature": "-20°C to 55°C",
    "Ingress Protection": "IP65"
  }'::jsonb,
  'LYRA-2500-AC',
  ARRAY['Plug & Play', 'Microinverter Compatible', 'LiFePO4', 'IP65', 'AC-Coupled', 'Balcony Storage', 'Smart AI', 'Dynamic Tariff'],
  'Compact plug-in home storage with fast backup, microinverter compatibility, and intelligent energy control.',
  '[
    {"label": "2560Wh Capacity", "desc": "High-density energy in a compact A4-size footprint with dimensions of 260 x 440 x 252 mm"},
    {"label": "1500W / 3000W Peak", "desc": "800W on-grid output (max 1500W) and 1500W off-grid output with 3000W peak power"},
    {"label": "10ms UPS Backup", "desc": "Ultra-fast backup switching keeps critical loads running with minimal interruption"},
    {"label": "Parallel Expansion", "desc": "Two units in parallel for 5120Wh capacity and 2400W output for easy scaling"}
  ]'::jsonb,
  'AC-Coupled Plug-in Balcony Energy Storage',
  '{
    "model_series": "LYRA-2500",
    "variants": ["LYRA-2500-AC-EU", "LYRA-2500-AC-UK"]
  }'::jsonb,
  '[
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
  '[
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
  ]'::jsonb,
  '[
    {
      "type": "key_features",
      "title": "Compact Storage, Built for Everyday Use",
      "features": [
        {"title": "High-density energy in a small footprint", "desc": "Lyra offers 2560Wh of storage in a compact frame with an A4 sheet footprint and dimensions of 260 x 440 x 252 mm."},
        {"title": "Strong output for essential loads", "desc": "The system supports 800W on-grid output (max. 1500W) and 1500W off-grid output, with 3000W peak power."},
        {"title": "Fast backup switching", "desc": "Lyra provides 10ms ultra-fast UPS backup, designed to keep critical loads running with minimal interruption."},
        {"title": "Parallel expansion available", "desc": "Two units can run in parallel for 5120Wh capacity and 2400W output, giving users an easy way to scale up over time."}
      ]
    },
    {
      "type": "why_standout",
      "title": "Why Lyra 2500 AC",
      "points": [
        {"title": "Plug-in retrofit simplicity", "desc": "Positioned as a plug-in balcony energy storage solution with 100% microinverter compatibility, making it suitable for retrofit scenarios without major system complexity."},
        {"title": "Fast recharge for real tariff windows", "desc": "0-80% SoC in 90 minutes, designed for short off-peak and negative-price windows."},
        {"title": "Compact but versatile", "desc": "Suitable for several residential use cases, including solar self-consumption, backup support, cost reduction, and distributed home energy points."},
        {"title": "Designed to fit anywhere", "desc": "Compact, lightweight, and adaptable to modern homes, with flexible placement and a cleaner residential look."}
      ]
    },
    {
      "type": "smart_energy",
      "title": "Intelligent Energy Control",
      "body": "Lyra supports multiple intelligent operation modes and integrates with AI-driven energy management. Smart AI, Self-Powered, and Manual ToU modes help users optimize charging and discharging based on dynamic tariffs, solar availability, and household demand. Compatible with 800+ energy providers and a broader AI HEMS ecosystem.",
      "bullets": ["Smart AI optimization", "Self-powered solar-first operation", "Manual time-of-use scheduling", "Dynamic tariff support", "AI energy assistant / schedule ecosystem"]
    },
    {
      "type": "reliability",
      "title": "Reliable, Durable, and Home-Ready",
      "bullets": ["IP65 protection", "10-year warranty", ">6000 life cycles", "-20°C to 55°C operating range", "28kg lightweight frame"],
      "body": "Lyra combines compact dimensions with durable build quality for everyday residential deployment. A long-life LFP storage solution designed for real-world household use."
    },
    {
      "type": "retrofit",
      "title": "Designed for Easy Retrofit",
      "points": [
        {"title": "Solar Retrofit", "desc": "100% microinverter compatibility makes Lyra suitable for plug-and-play balcony solar retrofit."},
        {"title": "Dual AC Management", "desc": "Dedicated sockets can prioritize backup loads or optimize appliance savings, even while plug-in solar is already part of the setup."},
        {"title": "Scalable Power", "desc": "Parallel operation allows users to double capacity and output without replacing the original system."}
      ]
    },
    {
      "type": "lifestyle",
      "title": "Fits Anywhere — Style Meets Space",
      "body": "Lyra is designed not only for function but also for home integration. Customizable aesthetics, ambient RGB lighting, and human presence intelligence describe a storage system that blends naturally into everyday living spaces.",
      "bullets": ["Interchangeable covers", "Ambient RGB lighting", "Human presence intelligence", "Better fit for modern interiors"]
    },
    {
      "type": "performance",
      "title": "Performance Snapshot",
      "specs": {"Capacity": "2560Wh / 5120Wh (parallel)", "AC Output On-grid": "800W (max. 1500W)", "AC Output Off-grid": "1500W / 2400W (parallel)", "Peak Power": "3000W", "UPS Switching": "10ms", "Life Cycles": ">6000", "Ingress Protection": "IP65", "Voltage / Frequency": "230V / 50Hz", "Dimensions": "260 x 440 x 252 mm", "Weight": "28kg", "Warranty": "10 years"}
    },
    {
      "type": "savings",
      "title": "Example Savings Scenario",
      "body": "Example system configuration of 800W PV + 2.56kWh ESS shows potential annual savings of up to EUR 403/year under the stated assumptions. This is an illustrative example, not a guaranteed result.",
      "assumptions": [{"label": "PV Yield", "value": "800 kWh"}, {"label": "Grid Price", "value": "EUR 0.40/kWh"}, {"label": "Peak/Valley Diff", "value": "EUR 0.20/kWh"}, {"label": "Self-consumption", "value": "20% to 98%"}, {"label": "Arbitrage Cycles", "value": "300/year"}, {"label": "Annual Savings", "value": "Up to EUR 403"}]
    },
    {
      "type": "use_cases",
      "title": "Made for Modern Residential Energy Use",
      "cards": ["Solar Maximizer", "Blackout Defender", "Bill Slasher", "Power Hub"],
      "body": "Lyra is designed for homeowners who want to stop wasting solar energy, protect essential devices during outages, reduce electricity costs through smart arbitrage, and create more resilient distributed energy points around the home."
    },
    {
      "type": "cta",
      "title": "Start with Smarter Plug-in Storage",
      "body": "Explore how Lyra 2500 AC can help you retrofit solar more easily, reduce wasted generation, and bring compact backup-ready storage into your home.",
      "buttons": ["Request Pricing", "Talk to Our Team", "Compare Storage Options"]
    }
  ]'::jsonb,
  true
)
ON CONFLICT (slug) DO NOTHING;