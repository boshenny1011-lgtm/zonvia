/*
  # Add Lyra 2500 AC page sections

  1. Modified Tables
    - `products` (lyra-2500-ac row)
      - `page_sections` populated with 10 content sections

  2. Sections Added
    - Section 1: Key Features (4 feature cards)
    - Section 2: Why Lyra 2500 AC (4 standout points)
    - Section 3: Intelligent Energy Control (smart energy with bullets)
    - Section 4: Reliability & Protection (reliability badges + body)
    - Section 5: Retrofit & Installation Advantages (3 retrofit points)
    - Section 6: Lifestyle & Home Integration (lifestyle with bullets)
    - Section 7: Performance Snapshot (specs table)
    - Section 8: Example Savings Scenario (savings with assumptions)
    - Section 9: Use Cases (4 use case cards)
    - Section 10: CTA (call to action with 3 buttons)

  3. Important Notes
    - Only modifies the lyra-2500-ac product
    - No schema changes, data update only
*/

UPDATE products SET
  page_sections = '[
    {
      "type": "key_features",
      "title": "Compact Storage, Built for Everyday Use",
      "features": [
        {
          "title": "High-density energy in a small footprint",
          "desc": "Lyra offers 2560Wh of storage in a compact frame with an A4 sheet footprint and dimensions of 260 x 440 x 252 mm."
        },
        {
          "title": "Strong output for essential loads",
          "desc": "The system supports 800W on-grid output (max. 1500W) and 1500W off-grid output, with 3000W peak power."
        },
        {
          "title": "Fast backup switching",
          "desc": "Lyra provides 10ms ultra-fast UPS backup, designed to keep critical loads running with minimal interruption."
        },
        {
          "title": "Parallel expansion available",
          "desc": "Two units can run in parallel for 5120Wh capacity and 2400W output, giving users an easy way to scale up over time."
        }
      ]
    },
    {
      "type": "why_standout",
      "title": "Why Lyra 2500 AC",
      "points": [
        {
          "title": "Plug-in retrofit simplicity",
          "desc": "Positioned as a plug-in balcony energy storage solution with 100% microinverter compatibility, making it suitable for retrofit scenarios without major system complexity."
        },
        {
          "title": "Fast recharge for real tariff windows",
          "desc": "0-80% SoC in 90 minutes, designed for short off-peak and negative-price windows."
        },
        {
          "title": "Compact but versatile",
          "desc": "Suitable for several residential use cases, including solar self-consumption, backup support, cost reduction, and distributed home energy points."
        },
        {
          "title": "Designed to fit anywhere",
          "desc": "Compact, lightweight, and adaptable to modern homes, with flexible placement and a cleaner residential look."
        }
      ]
    },
    {
      "type": "smart_energy",
      "title": "Intelligent Energy Control",
      "body": "Lyra supports multiple intelligent operation modes and integrates with AI-driven energy management. Smart AI, Self-Powered, and Manual ToU modes help users optimize charging and discharging based on dynamic tariffs, solar availability, and household demand. Compatible with 800+ energy providers and a broader AI HEMS ecosystem.",
      "bullets": [
        "Smart AI optimization",
        "Self-powered solar-first operation",
        "Manual time-of-use scheduling",
        "Dynamic tariff support",
        "AI energy assistant / schedule ecosystem"
      ]
    },
    {
      "type": "reliability",
      "title": "Reliable, Durable, and Home-Ready",
      "bullets": [
        "IP65 protection",
        "10-year warranty",
        ">6000 life cycles",
        "-20°C to 55°C operating range",
        "28kg lightweight frame"
      ],
      "body": "Lyra combines compact dimensions with durable build quality for everyday residential deployment. A long-life LFP storage solution designed for real-world household use."
    },
    {
      "type": "retrofit",
      "title": "Designed for Easy Retrofit",
      "points": [
        {
          "title": "Solar Retrofit",
          "desc": "100% microinverter compatibility makes Lyra suitable for plug-and-play balcony solar retrofit."
        },
        {
          "title": "Dual AC Management",
          "desc": "Dedicated sockets can prioritize backup loads or optimize appliance savings, even while plug-in solar is already part of the setup."
        },
        {
          "title": "Scalable Power",
          "desc": "Parallel operation allows users to double capacity and output without replacing the original system."
        }
      ]
    },
    {
      "type": "lifestyle",
      "title": "Fits Anywhere — Style Meets Space",
      "body": "Lyra is designed not only for function but also for home integration. Customizable aesthetics, ambient RGB lighting, and human presence intelligence describe a storage system that blends naturally into everyday living spaces.",
      "bullets": [
        "Interchangeable covers",
        "Ambient RGB lighting",
        "Human presence intelligence",
        "Better fit for modern interiors"
      ]
    },
    {
      "type": "performance",
      "title": "Performance Snapshot",
      "specs": {
        "Capacity": "2560Wh / 5120Wh (parallel)",
        "AC Output On-grid": "800W (max. 1500W)",
        "AC Output Off-grid": "1500W / 2400W (parallel)",
        "Peak Power": "3000W",
        "UPS Switching": "10ms",
        "Life Cycles": ">6000",
        "Ingress Protection": "IP65",
        "Voltage / Frequency": "230V / 50Hz",
        "Dimensions": "260 x 440 x 252 mm",
        "Weight": "28kg",
        "Warranty": "10 years"
      }
    },
    {
      "type": "savings",
      "title": "Example Savings Scenario",
      "body": "Example system configuration of 800W PV + 2.56kWh ESS shows potential annual savings of up to EUR 403/year under the stated assumptions. This is an illustrative example, not a guaranteed result.",
      "assumptions": [
        {"label": "PV Yield", "value": "800 kWh"},
        {"label": "Grid Price", "value": "EUR 0.40/kWh"},
        {"label": "Peak/Valley Diff", "value": "EUR 0.20/kWh"},
        {"label": "Self-consumption", "value": "20% to 98%"},
        {"label": "Arbitrage Cycles", "value": "300/year"},
        {"label": "Annual Savings", "value": "Up to EUR 403"}
      ]
    },
    {
      "type": "use_cases",
      "title": "Made for Modern Residential Energy Use",
      "cards": [
        "Solar Maximizer",
        "Blackout Defender",
        "Bill Slasher",
        "Power Hub"
      ],
      "body": "Lyra is designed for homeowners who want to stop wasting solar energy, protect essential devices during outages, reduce electricity costs through smart arbitrage, and create more resilient distributed energy points around the home."
    },
    {
      "type": "cta",
      "title": "Start with Smarter Plug-in Storage",
      "body": "Explore how Lyra 2500 AC can help you retrofit solar more easily, reduce wasted generation, and bring compact backup-ready storage into your home.",
      "buttons": [
        "Request Pricing",
        "Talk to Our Team",
        "Compare Storage Options"
      ]
    }
  ]'::jsonb,
  updated_at = now()
WHERE slug = 'lyra-2500-ac';
