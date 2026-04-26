/*
  # Add Atlas 6000 AC product

  1. New Data
    - Insert `Atlas 6000 AC` product into `products` table
    - Category: Battery Storage (existing category)
    - Fills the gap referenced by the homepage product showcase

  2. Product Details
    - 6.14 kWh capacity, 6000W power output
    - AC-coupled whole-home storage system
    - 10-year warranty, LiFePO4 chemistry
*/

INSERT INTO products (
  category_id,
  name,
  slug,
  tagline,
  description,
  price,
  original_price,
  image_url,
  capacity_kwh,
  power_output_w,
  weight_kg,
  dimensions,
  warranty_years,
  in_stock,
  featured,
  highlights,
  specs
) VALUES (
  '99ec5e10-b8b6-4558-8a7d-07806a88da39',
  'Atlas 6000 AC',
  'atlas-6000-ac',
  'Whole-Home Energy Storage',
  'The Atlas 6000 AC is a powerful whole-home battery storage system built for maximum energy independence. With 6.14 kWh of usable capacity and 6000W continuous output, it handles your entire household load including high-demand appliances. Advanced LiFePO4 chemistry ensures long life, safety, and outstanding performance through every season.',
  2799.00,
  3199.00,
  'https://images.pexels.com/photos/9875441/pexels-photo-9875441.jpeg?auto=compress&cs=tinysrgb&w=800',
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
  '{"Chemistry": "Lithium Iron Phosphate (LiFePO4)", "Efficiency": "96% round-trip", "Noise Level": "< 30dB", "Certifications": "CE, TÜV, UN38.3, IEC 62619", "Operating Temperature": "-10°C to 50°C"}'::jsonb
)
ON CONFLICT (slug) DO NOTHING;
