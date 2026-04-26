/*
  # Create Solar Kits category and Zonvia 1780W Solar Starter Kit product

  1. New Category
    - `Solar Kits` - category for bundled solar panel kits with microinverters

  2. New Product
    - `Zonvia 1780W Solar Starter Kit with OneHo Microinverter`
      - 1780W total module power (4x 445W panels)
      - 1600W OneHo microinverter
      - Slug: `zonvia-1780w-solar-starter-kit`
      - Includes key features, highlights, page sections, technical data
*/

INSERT INTO categories (id, name, slug, description, image_url, display_order)
VALUES (
  'b2a1c3d4-e5f6-7890-abcd-ef1234567890',
  'Solar Kits',
  'solar-kits',
  'Complete solar panel kits with microinverters — everything you need to start generating your own clean energy.',
  '/组合图1.png',
  2
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (
  name, slug, tagline, description, price, original_price,
  image_url, gallery_urls, category_id,
  power_output_w, weight_kg, dimensions, warranty_years,
  in_stock, featured, sku, rating, review_count,
  tags, quote, short_label,
  highlights, key_features, technical_data, datasheet_highlights,
  page_sections, visible
) VALUES (
  'Zonvia 1780W Solar Starter Kit with OneHo Microinverter',
  'zonvia-1780w-solar-starter-kit',
  'Your complete rooftop solar solution — panels, inverter, and everything in between.',
  'The Zonvia 1780W Solar Starter Kit bundles four high-efficiency 445 Wp monocrystalline panels with the powerful OneHo 1600W microinverter for a true plug-and-play rooftop experience. Designed for residential installations with 8-12 m² of usable roof space, this kit delivers up to 1,800 kWh per year in Central Europe, cutting your electricity bill from day one. Pair it with a Lyra, Atlas, or CBE battery to store surplus energy and use it at night.',
  1299.00,
  1599.00,
  '/组合图1.png',
  ARRAY['/拼图2.png', '/拼图3.png', '/光伏加逆变器.jpg', '/rooftop.jpg'],
  'b2a1c3d4-e5f6-7890-abcd-ef1234567890',
  1780,
  42.0,
  '1722 x 1134 x 30 mm (per panel)',
  12,
  true,
  true,
  'ZV-SK-1780',
  4.8,
  34,
  ARRAY['Solar Kit', 'Rooftop', 'Residential', '1780W'],
  'Stop paying for sunshine — start harvesting it.',
  '4x 445 Wp Panels + 1600W OneHo Microinverter',
  ARRAY[
    '4x 445 Wp high-efficiency monocrystalline solar panels',
    'OneHo 1600W microinverter with dual MPPT tracking',
    'Up to 1,800 kWh annual yield in Central Europe',
    'Compatible with Lyra, Atlas, and CBE battery storage',
    'Plug-and-play installation — no electrician required for basic setup',
    '12-year product warranty, 25-year performance guarantee',
    'IP68-rated panels for all-weather durability',
    'Real-time monitoring via OneHo app'
  ],
  '[
    {"label": "Total System Power", "desc": "1780 Wp from four 445 Wp panels"},
    {"label": "Inverter Output", "desc": "1600W continuous with dual MPPT"},
    {"label": "Expected Yield", "desc": "Up to 1,800 kWh/year (Central Europe, south-facing)"},
    {"label": "Battery Ready", "desc": "Pairs with Lyra 2500 AC, Atlas 6000 AC, or CBE 2000 Pro"}
  ]'::jsonb,
  '[
    {"label": "Module Power", "value": "4 x 445 Wp"},
    {"label": "Module Type", "value": "Monocrystalline PERC"},
    {"label": "Module Efficiency", "value": "22.2%"},
    {"label": "Inverter Model", "value": "OneHo HMS-1600-4T"},
    {"label": "Inverter Output", "value": "1600 W"},
    {"label": "MPPT Channels", "value": "4 (1 per panel)"},
    {"label": "Max Input Voltage", "value": "60 V DC"},
    {"label": "Grid Connection", "value": "Single-phase 230 V / 50 Hz"},
    {"label": "Panel Dimensions", "value": "1722 x 1134 x 30 mm"},
    {"label": "Panel Weight", "value": "10.5 kg each"},
    {"label": "Inverter Weight", "value": "3.2 kg"},
    {"label": "Protection Rating", "value": "IP68 (panels) / IP67 (inverter)"},
    {"label": "Operating Temp", "value": "-40 °C to +65 °C"},
    {"label": "Monitoring", "value": "OneHo App (WiFi)"},
    {"label": "Warranty", "value": "12 years product / 25 years performance"}
  ]'::jsonb,
  '[
    {"label": "System Power", "value": "1780 Wp", "extra": "4 panels"},
    {"label": "Annual Yield", "value": "~1,800 kWh", "extra": "Central Europe"},
    {"label": "Inverter", "value": "1600 W", "extra": "OneHo HMS"},
    {"label": "Efficiency", "value": "22.2%", "extra": "PERC cells"},
    {"label": "Warranty", "value": "12 / 25 yr", "extra": "product / performance"},
    {"label": "Weight", "value": "~45 kg", "extra": "total kit"}
  ]'::jsonb,
  '[
    {
      "type": "key_features",
      "title": "What''s in the Box",
      "features": [
        {"title": "4x 445 Wp Solar Panels", "desc": "High-efficiency monocrystalline PERC cells with 22.2% efficiency and IP68 all-weather rating."},
        {"title": "OneHo 1600W Microinverter", "desc": "Compact grid-tie inverter with 4 independent MPPT channels — each panel operates at peak performance."},
        {"title": "Mounting Hardware", "desc": "Complete rail and clamp kit for pitched or flat roof installation."},
        {"title": "Cabling & Connectors", "desc": "Pre-terminated MC4 cables and AC trunk cable for clean, fast wiring."}
      ]
    },
    {
      "type": "why_standout",
      "title": "Why This Kit Stands Out",
      "points": [
        {"title": "True 1780 Wp Output", "desc": "Four full-size 445 Wp panels deliver real-world power that smaller balcony systems simply cannot match."},
        {"title": "Dual MPPT per Panel", "desc": "The OneHo microinverter gives each panel its own tracker, so partial shading on one panel won''t drag down the rest."},
        {"title": "Battery-Ready Design", "desc": "Add a Lyra, Atlas, or CBE storage unit any time to capture surplus energy and use it after sunset."},
        {"title": "12 + 25 Year Warranty", "desc": "12-year product warranty plus a 25-year linear performance guarantee — built to last a generation."}
      ]
    },
    {
      "type": "smart_energy",
      "title": "Smart Energy for Your Home",
      "body": "With 1,800 kWh of clean energy per year, this kit can offset a significant portion of a typical household''s electricity consumption — especially when paired with battery storage.",
      "bullets": [
        "Reduce your grid dependence by up to 60%",
        "Save an estimated 200-400 EUR per year on electricity",
        "Pair with storage to reach 80-90% self-consumption",
        "Monitor real-time production from the OneHo app"
      ]
    },
    {
      "type": "savings",
      "title": "Your Potential Savings",
      "body": "Every kilowatt-hour you produce yourself is one you don''t buy from the grid. With rising electricity prices, the payback period keeps shrinking.",
      "assumptions": [
        {"label": "Electricity price", "value": "0.35 EUR/kWh"},
        {"label": "Annual yield (Central Europe, south)", "value": "~1,800 kWh"},
        {"label": "Self-consumption without battery", "value": "~35%"},
        {"label": "Self-consumption with battery", "value": "up to 90%"},
        {"label": "Estimated yearly savings", "value": "200-400 EUR"}
      ]
    }
  ]'::jsonb,
  true
)
ON CONFLICT (slug) DO NOTHING;
