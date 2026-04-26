/*
  # Add Atlas 6000 AC detail page sections

  1. Updated Fields
    - `page_sections` (jsonb) - 8 structured content sections for the Atlas 6000 AC product detail page

  2. Sections Added
    - Section 1: Key Features — AC-coupled retrofit, 3000W inverter, expandable 6-18kWh, microinverter compatibility
    - Section 2: Why It Stands Out — positioning, plug-and-play, AI HEMS, backup-ready
    - Section 3: Smart Energy Management — Smart AI HEMS integration, solar optimization, tariff shifting
    - Section 4: Reliability & Protection — LiFePO4, >6000 cycles, IP65, 10-year warranty, natural convection, heating film
    - Section 5: Backup & Output Performance — rated/peak output, EPS switching, AC voltage range
    - Section 6: Technical Snapshot — full spec table grouped by Battery, AC I/O, Backup, Communication, General, Efficiency
    - Section 7: Ideal Use Cases — solar upgrades, retrofit, backup, microinverter homes, expandable storage
    - Section 8: CTA — upgrade solar with smarter storage

  3. Important Notes
    - Only updates atlas-6000-ac product
    - All data sourced from official Atlas 6000 AC one-pager / datasheet
*/

UPDATE products SET
  page_sections = '[
    {
      "type": "key_features",
      "title": "Built for Smarter Solar Upgrades",
      "features": [
        {
          "title": "AC-coupled retrofit simplicity",
          "desc": "Atlas 6000 AC is specifically designed to upgrade existing solar systems without requiring complex rewiring, making it a strong fit for retrofit scenarios."
        },
        {
          "title": "Strong inverter performance",
          "desc": "The system includes a 3000W bidirectional inverter, supporting both charging and discharging as part of a home energy workflow."
        },
        {
          "title": "Expandable storage capacity",
          "desc": "A single unit starts at 6kWh, and the system can expand up to 18kWh in parallel for households with growing storage needs."
        },
        {
          "title": "Microinverter compatibility",
          "desc": "The datasheet explicitly states 100% compatibility with all micro-inverters, making Atlas a natural fit for homes already using microinverter-based solar systems."
        }
      ]
    },
    {
      "type": "why_standout",
      "title": "Why Atlas 6000 AC",
      "points": [
        {
          "title": "Designed for existing solar systems",
          "desc": "Atlas is not framed as a generic battery. It is clearly positioned as an AC-coupled system for seamlessly upgrading existing solar installations."
        },
        {
          "title": "True plug-and-play installation",
          "desc": "The datasheet emphasizes plug and play deployment and specifically notes that no complex rewiring is required."
        },
        {
          "title": "Smarter energy use with AI HEMS",
          "desc": "Atlas includes Smart AI HEMS via Conow, supporting better storage control and improved use of excess solar energy through the day and night."
        },
        {
          "title": "Backup-ready home energy security",
          "desc": "Atlas is built not only for self-consumption and tariff shifting, but also for reliable backup power capability during outages."
        }
      ]
    },
    {
      "type": "smart_energy",
      "title": "Smart AI HEMS Integration",
      "body": "The datasheet highlights Smart AI HEMS via Conow as a core part of the Atlas 6000 AC value proposition. The system is designed to store excess solar generation and shift usage toward peak tariff periods or nighttime demand, helping users make better use of self-generated power while improving household energy independence.",
      "bullets": [
        "AI HEMS via Conow",
        "Better use of excess solar energy",
        "Peak tariff optimization",
        "Nighttime energy usage support",
        "Energy independence for homeowners"
      ]
    },
    {
      "type": "reliability",
      "title": "Reliable, Durable, and Home-Ready",
      "bullets": [
        "LiFePO4 battery",
        ">6000 life cycles",
        "IP65 ingress rating",
        "10-year warranty",
        "Natural convection cooling",
        "Heating film for low-temp storage"
      ],
      "body": "Atlas 6000 AC is designed for long-life residential deployment with durable battery chemistry, weather-ready protection, and passive cooling. The datasheet also notes a heating film in the storage temperature range specification, supporting broader operating resilience."
    },
    {
      "type": "backup_performance",
      "title": "Backup-Ready Output Performance",
      "points": [
        {
          "title": "Rated output",
          "desc": "The datasheet lists rated 800W output and maximum 3000W output."
        },
        {
          "title": "Peak backup support",
          "desc": "Backup output peak is listed as 4500W for 3 seconds, supporting short bursts of higher-demand loads."
        },
        {
          "title": "Fast switching",
          "desc": "EPS switching time is given as ≤10 ms, positioning Atlas for fast backup transition."
        },
        {
          "title": "AC compatibility",
          "desc": "Output voltage range is listed as 220/230/240 VAC, with 50 Hz AC frequency."
        }
      ]
    },
    {
      "type": "tech_snapshot",
      "title": "Performance Snapshot",
      "groups": [
        {
          "group": "Battery Data",
          "rows": [
            {"label": "Single-unit capacity", "value": "6 kWh"},
            {"label": "Max parallel-unit capacity", "value": "18 kWh"},
            {"label": "Voltage range", "value": "15.0 V – 21.9 V"},
            {"label": "Rated voltage / capacity", "value": "19.2 V / 314 Ah"},
            {"label": "Battery type", "value": "LiFePO4"},
            {"label": "Life cycle", "value": ">6000 (25°C)"}
          ]
        },
        {
          "group": "AC Input / Output (On-Grid)",
          "rows": [
            {"label": "Input power", "value": "Max. 3000 W"},
            {"label": "Output power", "value": "Rated 800 W; Max. 3000 W"},
            {"label": "Output voltage range", "value": "220 / 230 / 240 VAC"},
            {"label": "AC frequency", "value": "50 Hz"},
            {"label": "Max input current", "value": "13.6 A"},
            {"label": "Power factor", "value": "0.8 lagging – 0.8 leading"},
            {"label": "Rated output power", "value": "3000 W"},
            {"label": "AC output current", "value": "Max. 13.6 A"}
          ]
        },
        {
          "group": "Backup (Off-Grid)",
          "rows": [
            {"label": "Output voltage / frequency", "value": "220 / 230 VAC, 50 Hz"},
            {"label": "Backup output peak", "value": "4500 W (3s)"},
            {"label": "EPS switching time", "value": "≤10 ms"}
          ]
        },
        {
          "group": "Communication",
          "rows": [
            {"label": "Wireless", "value": "Wi-Fi & Bluetooth LE"},
            {"label": "Wired", "value": "RS485, LAN"}
          ]
        },
        {
          "group": "General Parameters",
          "rows": [
            {"label": "Storage temperature", "value": "-20°C to +50°C (contains heating film)"},
            {"label": "Operating temperature", "value": "-30°C to +55°C"},
            {"label": "Operating humidity", "value": "≤85% RH (non-condensation)"},
            {"label": "Storage humidity", "value": "10% – 85% RH (non-condensation)"},
            {"label": "Ingress rating", "value": "IP65"},
            {"label": "Cooling mode", "value": "Natural convection"},
            {"label": "Dimensions", "value": "800 × 315 × 236 mm"},
            {"label": "Net weight", "value": "Approx. 60 kg"},
            {"label": "Warranty", "value": "10 years"}
          ]
        },
        {
          "group": "Efficiency",
          "rows": [
            {"label": "Max output efficiency", "value": "≥94.8%"},
            {"label": "Battery charge efficiency", "value": "≥94.5%"}
          ]
        }
      ]
    },
    {
      "type": "use_cases",
      "title": "Ideal for Solar Upgrades and Home Energy Independence",
      "cards": [
        "Existing solar system upgrades",
        "AC-coupled retrofit projects",
        "Homeowners wanting backup support",
        "Homes using microinverter-based solar",
        "Households seeking expandable energy storage"
      ],
      "body": "Atlas 6000 AC is best positioned for homeowners who already have solar and want to add storage without rebuilding their system from scratch. It combines retrofit simplicity, backup readiness, and expandable capacity in a system designed for practical everyday energy use."
    },
    {
      "type": "cta",
      "title": "Upgrade Your Existing Solar with Smarter Storage",
      "body": "Explore how Atlas 6000 AC can help you add plug-and-play storage, backup power, and expandable energy control to your current solar system.",
      "buttons": ["Request Pricing", "Talk to Our Team", "Compare Storage Options"]
    }
  ]'::jsonb
WHERE slug = 'atlas-6000-ac';
