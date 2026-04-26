/*
  # Insert CBE 2000 Pro product with final data

  1. New Data
    - CBE 2000 Pro product with all fields populated to final state
    - Includes page_sections, technical_data, datasheet_highlights, key_features
*/

INSERT INTO products (
  category_id, name, slug, tagline, description, price, original_price,
  image_url, gallery_urls, capacity_kwh, power_output_w, weight_kg, dimensions,
  warranty_years, in_stock, featured, highlights, specs,
  sku, tags, quote, key_features,
  short_label, models_info, technical_data, datasheet_highlights, page_sections, visible
) VALUES (
  '99ec5e10-b8b6-4558-8a7d-07806a88da39',
  'CBE 2000 Pro',
  'cbe-2000-pro',
  'Smart Balcony Solar & Storage Solution',
  'The CBE 2000 Pro is an all-in-one micro energy storage system designed for homeowners who want a smarter way to combine solar generation, battery storage, and daily energy control. It supports direct PV input, fast backup switching, dynamic tariff optimization, and expandable storage capacity in one flexible platform.',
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
    '2600W PV input with 4 MPPT',
    '2500W bidirectional inverter',
    'Expandable from 2kWh to 12kWh',
    'Parallelable up to 36kWh',
    '10ms UPS backup',
    'AI Energy Schedule',
    'Dynamic Tariff',
    'Zero Export to the Grid'
  ],
  '{"Chemistry": "LiFePO4", "Certifications": "IP65", "Communication": "Wi-Fi, Bluetooth LE, Ethernet, RS485"}'::jsonb,
  'CME03-2BS204',
  ARRAY['All-in-One', 'AI HEMS', 'LiFePO4', '4 MPPT', 'Balcony Solar', 'Expandable', 'UPS Backup', 'Tuya Ecosystem', 'Zero Export'],
  'Smart balcony solar & storage solution with direct PV input, AI energy scheduling, and expandable home storage.',
  '[
    {"label": "2600W PV Input with 4 MPPT", "desc": "Direct solar input for solar-first setups and smarter self-consumption"},
    {"label": "2500W Bidirectional Inverter", "desc": "Efficient daily charging and discharging with strong AC performance"},
    {"label": "Expandable 2kWh to 12kWh", "desc": "Start small and scale up, with total parallel capacity up to 36kWh"},
    {"label": "10ms UPS Backup", "desc": "Fast backup switching to support essential loads with minimal interruption"}
  ]'::jsonb,
  'All-in-one AI-Powered Micro ESS',
  '{
    "model_series": "CME03-2BS204",
    "variants": ["CME03-2BS204", "CME03-2BS204-07", "CME03-2BS204-08", "CME03-2BS204-19"]
  }'::jsonb,
  '[
    {"label": "PV INPUT", "value": "2600 W"},
    {"label": "MPPT", "value": "4 MPPT"},
    {"label": "BIDIRECTIONAL INVERTER", "value": "2500 W"},
    {"label": "STORAGE CAPACITY", "value": "2 kWh to 12 kWh"},
    {"label": "PARALLEL CAPACITY", "value": "Up to 36 kWh"},
    {"label": "UPS SWITCHING", "value": "10 ms"},
    {"label": "BATTERY TYPE", "value": "LiFePO4"},
    {"label": "BATTERY CYCLE LIFE", "value": "6000 cycles"},
    {"label": "INGRESS PROTECTION", "value": "IP65"},
    {"label": "OPERATING TEMPERATURE", "value": "-20 °C to +55 °C"},
    {"label": "WARRANTY", "value": "10 years"}
  ]'::jsonb,
  '[
    {"label": "PV Input", "value": "2600 W", "extra": "4 MPPT channels"},
    {"label": "Inverter", "value": "2500 W bidirectional"},
    {"label": "Storage", "value": "2 kWh to 12 kWh", "extra": "Parallelable up to 36 kWh"},
    {"label": "UPS Backup", "value": "10 ms switching"},
    {"label": "Battery", "value": "LiFePO4", "extra": "6000 cycles"},
    {"label": "Protection", "value": "IP65"},
    {"label": "Operating Temp", "value": "-20 °C to +55 °C"},
    {"label": "Warranty", "value": "10 years"},
    {"label": "AI Features", "value": "AI Energy Schedule, Dynamic Tariff, Zero Export"}
  ]'::jsonb,
  '[
    {
      "type": "key_features",
      "title": "Built for Smarter Solar Storage",
      "features": [
        {"title": "Direct solar input", "desc": "CBE 2000 Pro supports 2600W PV input with 4 MPPT, making it suitable for solar-first setups and smarter self-consumption."},
        {"title": "Strong AC performance", "desc": "The system includes a 2500W bidirectional inverter, designed for efficient daily charging and discharging."},
        {"title": "Expandable storage", "desc": "The system starts from 2kWh and scales to 12kWh, with total parallel capacity up to 36kWh."},
        {"title": "Fast backup support", "desc": "With 10ms UPS backup, CBE 2000 Pro is built to support essential loads with minimal interruption."}
      ]
    },
    {
      "type": "why_standout",
      "title": "Why CBE 2000 Pro",
      "points": [
        {"title": "Future-proof performance", "desc": "A next-generation balcony and residential storage system with 4 MPPT, 2600W PV input, and 2500W bidirectional AC."},
        {"title": "Flexible deployment", "desc": "5-minute setup, easy retrofit, and the ability to grow with changing household energy needs."},
        {"title": "AI-driven savings", "desc": "Built around AI HEMS, automatically optimizing charging and discharging based on dynamic electricity pricing and demand."},
        {"title": "Broader smart-home ecosystem", "desc": "Designed to work within a Tuya-powered ecosystem, helping unify energy control with lighting, HVAC, and EV charging."}
      ]
    },
    {
      "type": "smart_energy",
      "title": "AI Energy Scheduling",
      "body": "CBE 2000 Pro uses an AI energy manager to learn usage habits and optimize charging and discharging in real time. It supports dynamic tariffs, adaptive smart scheduling, and lower-cost charging windows, helping increase self-consumption and reduce unnecessary grid dependence.",
      "bullets": ["Adaptive smart schedule in dynamic tariff", "Smart charging from the grid in winter", "Maximized use of low-price charging windows", "Better daily self-consumption of solar power"]
    },
    {
      "type": "lifestyle",
      "title": "Powered by an Intelligent Energy Ecosystem",
      "body": "CBE is powered by Tuya, allowing users to operate connected devices such as lighting, HVAC, and EV chargers from one system. This makes CBE more than a battery — it becomes part of a broader home energy control layer.",
      "bullets": ["Powered by Tuya ecosystem", "Unify multiple smart energy devices", "AI-driven automation", "Custom energy-saving scenes"]
    },
    {
      "type": "reliability",
      "title": "Reliable, Durable, and Ready for Daily Use",
      "bullets": ["IP65 protection", "6000-cycle LFP battery", "10-year warranty", "-20°C to 55°C operating range", "Zero export support"],
      "body": "CBE 2000 Pro is a durable long-life storage solution engineered for real-world everyday use, with strong weather resistance, resilient battery chemistry, and long-term operating stability."
    },
    {
      "type": "lifestyle",
      "title": "Flexible Deployment for Different Energy Needs",
      "body": "CBE can move from box to power, from home to business, and from simple balcony solar to broader energy scenarios. It is easy to deploy and able to adapt in real time as user needs change.",
      "bullets": ["5-minute setup", "Easy retrofit", "Expandable over time", "Works across multiple application types"]
    },
    {
      "type": "use_cases",
      "title": "Designed for Multiple Energy Scenarios",
      "cards": ["Balcony Solar Power", "Residential Solar Power", "SMB Solar Power", "Off-grid Power Supply"],
      "body": "CBE 2000 Pro is not positioned for just one narrow use case. It is designed for balcony applications, residential systems, small business use, and off-grid scenarios."
    },
    {
      "type": "performance",
      "title": "Performance Snapshot",
      "specs": {"PV Input": "2600 W", "MPPT": "4 MPPT", "Bidirectional Inverter": "2500 W", "Storage Capacity": "2 kWh to 12 kWh", "Parallel Capacity": "Up to 36 kWh", "UPS Switching": "10 ms", "Battery Chemistry": "LFP", "Battery Cycle Life": "6000 cycles", "Warranty": "10 years", "Ingress Protection": "IP65"}
    },
    {
      "type": "savings",
      "title": "Example Savings Scenario",
      "body": "An example configuration using CBE 2000 Pro (4kWh) + 2.6kW solar + smart meter + AI Energy Schedule shows estimated annual savings of approximately 1,116 EUR/year under the provided assumptions. This is an illustrative example, not a guaranteed return.",
      "assumptions": [{"label": "Solar generation", "value": "2,847 kWh/year"}, {"label": "Effective throughput", "value": "2,792 kWh/year"}, {"label": "Self-consumption", "value": "98%"}, {"label": "Electricity price", "value": "0.40 EUR/kWh"}]
    },
    {
      "type": "cta",
      "title": "Build a Smarter Solar & Storage Setup",
      "body": "Explore how CBE 2000 Pro can support direct solar input, expandable storage, and intelligent home energy management in one system.",
      "buttons": ["Request Pricing", "Talk to Our Team", "Compare Storage Options"]
    }
  ]'::jsonb,
  true
)
ON CONFLICT (slug) DO NOTHING;