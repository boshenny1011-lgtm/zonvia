/*
  # Insert OneHo EQ Microinverter 1T1 product

  1. New Data
    - New category "Microinverters" for microinverter products
    - OneHo EQ Microinverter 1T1 (EQ-500-P) product with full details
    - Includes page_sections, technical_data, datasheet_highlights, key_features
    - All section types follow existing CBE/Lyra pattern

  2. Product Details
    - 500W single-module microinverter, 1.48kg ultra-lightweight
    - 16A high-current input, 12V ultra-low start-up voltage
    - Built-in VDE relay, PLC communication, IP67
    - 25-year warranty
    - Page sections: key_features, why_standout, smart_energy, reliability, use_cases, performance, cta
*/

INSERT INTO categories (id, name, slug, description, image_url, display_order)
VALUES (
  'c3d4e5f6-a7b8-9012-cdef-345678901234',
  'Microinverters',
  'microinverters',
  'High-efficiency microinverters for module-level power optimization',
  NULL,
  3
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (
  category_id, name, slug, tagline, description, price, original_price,
  image_url, gallery_urls, capacity_kwh, power_output_w, weight_kg, dimensions,
  warranty_years, in_stock, featured, highlights, specs,
  sku, tags, quote, key_features,
  short_label, models_info, technical_data, datasheet_highlights, page_sections, visible
) VALUES (
  'c3d4e5f6-a7b8-9012-cdef-345678901234',
  'ONEHO EQ Microinverter 1T1',
  'oneho-eq-microinverter-1t1',
  'Ultra-Lightweight 500W Single-Module Microinverter',
  'The OneHo EQ Microinverter 1T1 is a high-performance, single-module microinverter designed specifically for residential and commercial photovoltaic systems. Engineered to overcome the limitations of traditional microinverters, the 1T1 features a 16A high-current input design, making it fully compatible with modern 182mm and 210mm large-format PV modules (400W to 700W+) without power clipping. With a peak output of 550VA and a rated output of 500W, the 1T1 offers industry-leading power density in an ultra-compact, fully polymeric body weighing just 1.48kg.',
  299.00,
  349.00,
  '/image.png',
  NULL,
  NULL,
  500,
  1.48,
  '215 x 173 x 31 mm',
  25,
  true,
  true,
  ARRAY[
    '500W rated / 550VA peak output',
    '16A high-current input for large modules',
    '12V ultra-low start-up voltage',
    'Built-in VDE-compliant relay',
    'PLC communication',
    'IP67 enclosure',
    '1.48kg ultra-lightweight',
    '25-year standard warranty'
  ],
  '{"Model": "EQ-500-P", "Peak Output": "550 VA", "Rated Output": "500 W", "Max Input Current": "16 A", "Start-up Voltage": "12 V", "Communication": "PLC", "Enclosure": "IP67"}'::jsonb,
  'EQ-500-P',
  ARRAY['Microinverter', 'Module-Level MPPT', 'PLC', 'IP67', 'Residential Solar', 'Commercial Solar', 'Balcony Solar', '25-Year Warranty'],
  'Redefining Microinverter Performance — the industry''s lightest 500W microinverter with built-in relay protection and 12V ultra-low start-up.',
  '[
    {"label": "550VA Peak Output", "desc": "Industry-leading power density in an ultra-compact 1.48kg body"},
    {"label": "16A High-Current Input", "desc": "Fully compatible with 400W to 700W+ large-format PV modules"},
    {"label": "12V Start-up Voltage", "desc": "Earlier sunrise activation and later sunset operation for higher yield"},
    {"label": "Built-in Safety Relay", "desc": "VDE-compliant independent grid disconnection at module level"}
  ]'::jsonb,
  'Ultra-Lightweight 500W Microinverter',
  '{
    "model_series": "EQ Series",
    "variants": ["EQ-500-P (1T1)"]
  }'::jsonb,
  '[
    {"label": "MODEL", "value": "EQ-500-P"},
    {"label": "PEAK OUTPUT", "value": "550 VA"},
    {"label": "RATED OUTPUT", "value": "500 W"},
    {"label": "MAX INPUT CURRENT", "value": "16 A"},
    {"label": "START-UP VOLTAGE", "value": "12 V"},
    {"label": "MPPT VOLTAGE RANGE", "value": "22 V - 60 V"},
    {"label": "MAX INPUT VOLTAGE", "value": "65 V"},
    {"label": "WEIGHT", "value": "1.48 kg"},
    {"label": "DIMENSIONS", "value": "215 x 173 x 31 mm"},
    {"label": "COMMUNICATION", "value": "PLC"},
    {"label": "ENCLOSURE", "value": "IP67"},
    {"label": "OPERATING TEMPERATURE", "value": "-40 °C to +65 °C"},
    {"label": "MAX AMBIENT", "value": "65 °C (full power, no derating)"},
    {"label": "GRID COMPLIANCE", "value": "EN 50549-1, VDE-AR-N 4105, CEI 0-21"},
    {"label": "WARRANTY", "value": "25 years"}
  ]'::jsonb,
  '[
    {"label": "Peak Output", "value": "550 VA"},
    {"label": "Rated Output", "value": "500 W"},
    {"label": "Max Input Current", "value": "16 A"},
    {"label": "Start-up Voltage", "value": "12 V"},
    {"label": "Weight", "value": "1.48 kg"},
    {"label": "Efficiency", "value": "98% peak"},
    {"label": "Enclosure", "value": "IP67"},
    {"label": "Communication", "value": "PLC"},
    {"label": "Warranty", "value": "25 years"}
  ]'::jsonb,
  '[
    {
      "type": "key_features",
      "title": "Engineered for Next-Generation Solar Modules",
      "features": [
        {"title": "Ultimate Power Density", "desc": "Weighing only 1.48kg, the 1T1 achieves a power density of 7W/inch³ — approximately 1.25x higher than Enphase IQ8H. The ultra-compact polymeric body reduces roof load and simplifies installation."},
        {"title": "12V Ultra-Low Start-up", "desc": "While most competitors require 16V or higher to activate, the 1T1 starts at just 12V. This extends the daily power generation window, waking up earlier at sunrise and continuing later at sunset."},
        {"title": "16A High-Current Input", "desc": "Fully compatible with modern 182mm and 210mm large-format PV modules (400W to 700W+). No power clipping, no performance compromise with high-power panels."},
        {"title": "Built-in VDE Relay", "desc": "An integrated VDE-compliant relay enables independent grid disconnection at the module level, eliminating the cost and complexity of external breakdown switches required by alternatives like Enphase or Atmoce."}
      ]
    },
    {
      "type": "why_standout",
      "title": "Why ONEHO EQ Microinverter",
      "points": [
        {"title": "Industry-lightest 500W class", "desc": "At 1.48kg with a fully polymeric enclosure, the 1T1 is significantly lighter than competing metal-cased units, reducing structural requirements and installation labor."},
        {"title": "Extended energy harvest", "desc": "The 12V ultra-low start-up voltage means the system activates earlier each morning and stays active later each evening, capturing more energy per day than higher-threshold competitors."},
        {"title": "Integrated safety architecture", "desc": "Built-in relay protection provides module-level grid disconnection without additional hardware, meeting VDE safety standards out of the box."},
        {"title": "Industrial-grade reliability", "desc": "Designed with Huawei-class reliability logic, IP67 enclosure, and full-power operation up to 65°C ambient without derating. Built for 25 years of outdoor performance."}
      ]
    },
    {
      "type": "smart_energy",
      "title": "Intelligent System Integration",
      "body": "The ONEHO EQ Microinverter 1T1 is the core component of the ONEHO Energy System. Each unit independently tracks the maximum power point of its connected module, eliminating mismatch losses caused by shading or debris. Through the ONEHO Cloud Platform, installers can view real-time performance data for every single panel.",
      "bullets": ["Module-level MPPT for maximum yield from each panel", "PLC communication through concrete walls and long distances", "Real-time monitoring via ONEHO Cloud Platform", "Remote diagnostics and panel-level performance tracking", "EQ Gateway provides Ethernet, Wi-Fi, or 4G connectivity"]
    },
    {
      "type": "reliability",
      "title": "Built for Decades of Outdoor Performance",
      "bullets": ["IP67 full protection", "Full power at 65°C", "PLC — no WiFi dropout", "25-year standard warranty", "Huawei-class reliability"],
      "body": "The 1T1 is engineered for extreme environments with an IP67 enclosure, capable of running at full power up to 65°C ambient temperature without derating. The stable PLC communication ensures robust data transmission where WiFi-based solutions fail."
    },
    {
      "type": "use_cases",
      "title": "Versatile Application Scenarios",
      "cards": ["Residential Rooftops", "Commercial Distributed PV", "Balcony Solar Systems", "Complex Shading Conditions"],
      "body": "From residential rooftops with complex shading to small commercial distributed PV projects and high-efficiency balcony solar systems, the 1T1 adapts to diverse installation scenarios with module-level optimization."
    },
    {
      "type": "performance",
      "title": "Performance Snapshot",
      "specs": {
        "Model": "EQ-500-P",
        "Peak Output Power": "550 VA",
        "Rated Output Power": "500 W",
        "Max Input Current": "16 A",
        "Start-up Voltage": "12 V",
        "MPPT Voltage Range": "22 V - 60 V",
        "Max Input Voltage": "65 V",
        "Peak Efficiency": "98%",
        "Weight": "1.48 kg",
        "Dimensions": "215 x 173 x 31 mm",
        "Communication": "PLC",
        "Enclosure Rating": "IP67",
        "Operating Temp": "-40°C to +65°C",
        "Grid Compliance": "EN 50549-1, VDE-AR-N 4105, CEI 0-21",
        "Warranty": "25 years"
      }
    },
    {
      "type": "cta",
      "title": "Power Every Panel to Its Full Potential",
      "body": "Discover how the ONEHO EQ Microinverter 1T1 delivers module-level optimization, built-in safety, and 25-year reliability for residential and commercial solar systems.",
      "buttons": ["Request Pricing", "Talk to Our Team", "View Technical Datasheet"]
    }
  ]'::jsonb,
  true
)
ON CONFLICT (slug) DO NOTHING;