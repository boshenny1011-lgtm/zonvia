/*
  # Insert Lyra 2500 AC and Atlas 6000 AC products

  1. New Data
    - Insert `CoNow Lyra 2500 AC` product - Plug-in balcony energy storage
    - Insert `CoNow Atlas 6000 AC` product - AC-coupled whole-home storage
    - Both products belong to existing Battery Storage category

  2. Product Details
    - Lyra: 2560 Wh capacity, 1500W output, plug-and-play design
    - Atlas: 6.14 kWh capacity, 6000W output, expandable up to 30 kWh

  3. Important Notes
    - Uses ON CONFLICT to avoid duplicates if products already exist
    - Both products are marked as featured and in stock
*/

INSERT INTO products (
  category_id, name, slug, tagline, description, price, original_price,
  image_url, gallery_urls, capacity_kwh, power_output_w, weight_kg, dimensions,
  warranty_years, in_stock, featured, highlights, specs, short_label
) VALUES (
  '99ec5e10-b8b6-4558-8a7d-07806a88da39',
  'CoNow Lyra 2500 AC',
  'lyra-2500-ac',
  'Plug-in Balcony Energy Storage',
  'A simple plug-in storage solution that works with your existing solar panels. Easy to install, no rewiring needed. Perfect for balconies and apartments.',
  1299.00,
  1499.00,
  '/6e4b59d4f5a2c366f09046d095f9608f.png',
  ARRAY['/lyra_dpp1.jpg', '/lyra_dpp2.png', '/lyra_dpp3.png', '/lyra_dpp4.png', '/lyra_dpp5.png'],
  2.56,
  1500,
  35.00,
  '450 x 400 x 180 mm',
  10,
  true,
  true,
  ARRAY[
    'Plug & play installation - no rewiring needed',
    '100% microinverter compatible',
    '2560 Wh LiFePO4 battery capacity',
    '1500W continuous output, 3000W peak',
    '10ms seamless backup switching',
    'Compact design for balcony and apartment use',
    'Wi-Fi monitoring and app control'
  ],
  '{"Chemistry": "LiFePO4", "Efficiency": "95% round-trip", "Certifications": "CE, TÜV", "Operating Temperature": "-10°C to 45°C"}'::jsonb,
  'Plug-in Balcony Storage'
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (
  category_id, name, slug, tagline, description, price, original_price,
  image_url, capacity_kwh, power_output_w, weight_kg, dimensions,
  warranty_years, in_stock, featured, highlights, specs, short_label
) VALUES (
  '99ec5e10-b8b6-4558-8a7d-07806a88da39',
  'CoNow Atlas 6000 AC',
  'atlas-6000-ac',
  'Whole-Home Energy Storage',
  'The Atlas 6000 AC is a powerful whole-home battery storage system built for maximum energy independence. With 6.14 kWh of usable capacity and 6000W continuous output, it handles your entire household load including high-demand appliances. Advanced LiFePO4 chemistry ensures long life, safety, and outstanding performance through every season.',
  2799.00,
  3199.00,
  '/780677156a71a405cb44e296fe466392.png',
  6.14,
  6000,
  68.00,
  '580 x 500 x 200 mm',
  10,
  true,
  true,
  ARRAY[
    'High-capacity 6.14 kWh LiFePO4 battery for whole-home energy storage',
    'Continuous 6000W AC output powers entire household loads',
    'Modular design supports expansion up to 30 kWh',
    'Integrated hybrid inverter for simplified installation',
    'Advanced thermal management for all-weather reliability',
    'Real-time monitoring via app and web dashboard',
    'Over 8000 charge cycles at 80% depth of discharge'
  ],
  '{"Chemistry": "Lithium Iron Phosphate (LiFePO4)", "Efficiency": "96% round-trip", "Noise Level": "< 30dB", "Certifications": "CE, TÜV, UN38.3, IEC 62619", "Operating Temperature": "-10°C to 50°C"}'::jsonb,
  'AC-Coupled Whole-Home Storage'
)
ON CONFLICT (slug) DO NOTHING;