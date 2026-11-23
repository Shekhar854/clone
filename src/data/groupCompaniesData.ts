export interface CompanyCapability {
  title: string;
  description: string;
  specs: string[];
}

export interface CompanyProject {
  title: string;
  client: string;
  location: string;
  highlight: string;
  image: string;
}

export interface GroupCompany {
  id: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  logo: string;
  logoLight?: string;
  isSvg?: boolean;
  color: string;
  accentBg: string;
  heroImage: string;
  summary: string;
  overview: string;
  mandate: string;
  stats: { label: string; value: string; detail: string }[];
  capabilities: CompanyCapability[];
  infrastructure: {
    facility: string;
    area: string;
    equipment: string[];
  };
  projects: CompanyProject[];
  leadership: {
    name: string;
    role: string;
    quote: string;
    image: string;
  };
  synergyRole: string;
}

export const groupCompanies: GroupCompany[] = [
  {
    id: "signage-india",
    name: "Signage India Pvt. Ltd.",
    shortName: "Signage India",
    category: "Founding Anchor & Industrial Fabrication",
    tagline: "Turnkey Architectural Signs, Wayfinding & Structural Pylons Since 1998",
    logo: "/logos/signage-group-yellow-cropped.png",
    color: "#F5B82E",
    accentBg: "from-[#F5B82E]/20 to-[#F5B82E]/5",
    heroImage:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    summary:
      "The flagship engineering and fabrication powerhouse of The Signage Group. Specializing in massive architectural sky signs, highway cantilevers, international sporting stadium overlays, and BIM-integrated wayfinding across India.",
    overview:
      "Founded in 1998 in Delhi NCR, Signage India Pvt. Ltd. transformed the Indian visual communication landscape from manual sign-making into a CAD/CAM industrialized science. With over 50,000 installations across 28 states, Signage India manages high-altitude structural engineering, seismic-compliant pylon foundations, and multi-venue turnkey tournament overlays.",
    mandate:
      "To engineer monumental, structurally sound visual markers that define city skylines and guide millions of citizens with zero failure tolerance.",
    stats: [
      { label: "Established Legacy", value: "1998", detail: "25+ Years of Leadership" },
      { label: "Assets Delivered", value: "50,000+", detail: "Pan-India Installation" },
      { label: "Central Facility", value: "60,000", detail: "Sq.Ft Mega-Plant in NCR" },
      { label: "Height Riggers", value: "150+", detail: "Certified Safety Specialists" },
    ],
    capabilities: [
      {
        title: "Monumental Skyline Pylons & Sky Signs",
        description:
          "High-elevation architectural signs engineered to resist extreme gusting wind speeds up to 180 km/h with FEA wind-tunnel simulations and seismic anchor cages.",
        specs: ["Grade 304/316 Stainless Steel", "Internal Hot-Dip Galvanized Trusses", "Seismic Zone IV/V Engineering"],
      },
      {
        title: "Highway & Transit Retroreflective Cantilevers",
        description:
          "NHAI & MoRTH compliant overhead highway gantries, airport terminal directional wayfinding, and metro station wayfinding systems.",
        specs: ["High-Intensity Microprismatic Sheeting", "Die-Cut Legend Aluminum Panels", "Anti-Dew & Anti-Graffiti Overlays"],
      },
      {
        title: "Stadium & Mega-Event Dressing",
        description:
          "Fast-track turnkey venue dressing for global sporting events (Commonwealth Games 2010, F1 Indian Grand Prix, ICC World Tournaments).",
        specs: ["In-Stadia Perimeter Signage", "Grand Entrance Arches & Podiums", "High-Resolution Media Tribunes"],
      },
      {
        title: "Architectural BIM Wayfinding Schemes",
        description:
          "Pedestrian spatial flow mapping, tactile accessibility markers, and high-contrast indoor navigation for hospitals and corporate tech parks.",
        specs: ["ADA/Braille Compliant Tactile Signs", "Modular Slotted Directory Systems", "Concealed Magnetic Mounting"],
      },
    ],
    infrastructure: {
      facility: "Delhi NCR Central Mega-Plant",
      area: "60,000 Sq. Ft. Enclosed Complex",
      equipment: [
        "5-Meter Super-Wide UV Roll-to-Roll Flatbed Printing Lines",
        "Multi-Axis Heavy Industrial CNC Routers & Waterjet Cutters",
        "Automated Channel Letter Benders & Liquid Acrylic Dispensers",
        "Cleanroom Electrostatic Powder Coating & Curing Ovens",
        "Submerged Arc & Robotic TIG/MIG Structural Steel Welding Bays",
      ],
    },
    projects: [
      {
        title: "Commonwealth Games 2010 Venue Overlay",
        client: "CWG Organising Committee",
        location: "12 Stadium Venues, New Delhi",
        highlight: "Turnkey delivery of 14,000+ venue signs, entrance arches & media tribunes with zero delays.",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Buddh International F1 Circuit Signage",
        client: "Formula 1 Grand Prix India",
        location: "Greater Noida, UP",
        highlight: "High-speed FIA trackside retroreflective markers, paddock club wayfinding & pit-lane pylons.",
        image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Pan-India Banking Network Rebrand",
        client: "State Bank & Private Banking Consortium",
        location: "1,200 Branches Nationwide",
        highlight: "Delivered 1,200 illuminated facade fascias across 22 states in a synchronized 90-day rollout.",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      },
    ],
    leadership: {
      name: "Rajiv Sharma",
      role: "Managing Director",
      quote:
        "Signage India laid the foundation of industrial precision in our sector. We treat visual markers not as disposable advertising, but as monumental civic architecture that endures.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    },
    synergyRole: "Structural Engineering, Master Fabrication & National Installation Execution",
  },
  {
    id: "promocare",
    name: "PromoCare",
    shortName: "PromoCare",
    category: "Operations, Illumination & 24/7 Asset Care",
    tagline: "Nationwide Signage Audits, Lifecycle SLA Maintenance & Emergency Restoration",
    logo: "/logos/promocare.png",
    color: "#2563EB",
    accentBg: "from-[#2563EB]/20 to-[#10B981]/10",
    heroImage:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
    summary:
      "The dedicated asset maintenance, illumination health, and nationwide emergency restoration division. Guaranteeing 99.4% visual uptime for critical corporate facades, retail chains, and highway pylons across 28 states.",
    overview:
      "A sign is only as effective as its night-time luminescence and physical upkeep. PromoCare was established to eliminate brand degradation caused by burnt-out LEDs, weathering, storm damage, and uncalibrated illumination. Equipped with a dedicated rapid-response fleet and cloud telemetry, PromoCare monitors over 18,000 assets nationwide.",
    mandate:
      "To ensure that every brand sign under our care shines with 100% uniformity, safety compliance, and zero downtime 365 nights a year.",
    stats: [
      { label: "Assets Under Care", value: "18,000+", detail: "Pan-India Maintenance" },
      { label: "Uptime SLA", value: "99.4%", detail: "Guaranteed Luminescence" },
      { label: "Response Fleet", value: "12 Units", detail: "Mobile Rigging Depots" },
      { label: "Emergency SLA", value: "48 Hrs", detail: "Storm & Structural Repair" },
    ],
    capabilities: [
      {
        title: "24/7 Illumination Audits & Driver Care",
        description:
          "Scheduled night-time photometric lux surveys, infrared thermal imaging of power supplies, and instant LED module replacements.",
        specs: ["Photometric Lux Field Mapping", "Constant-Current Driver Swaps", "Mean Time To Repair < 48 Hrs"],
      },
      {
        title: "Structural Torque & Anchor Safety Inspections",
        description:
          "Periodic ultrasonic testing of high-rise welds, foundation bolt torque verification, and corrosion mitigation for coastal assets.",
        specs: ["Calibrated Digital Torque Wrenches", "Corrosion-Proof Chemical Coatings", "Structural Audit Certification"],
      },
      {
        title: "High-Altitude Facade & Pylon Deep Cleans",
        description:
          "De-ionization chemical wash and atmospheric pollution cleaning for super-tall architectural acrylics, polycarbonate, and ACM fascias.",
        specs: ["De-Ionized Water Wash Systems", "Non-Abrasive Optical Polishing", "Boom Lift & Cradle Access Crews"],
      },
      {
        title: "Cloud Geotagged Asset Portal",
        description:
          "Proprietary client dashboard providing real-time photographic proof of audits, SLA tracking, and instant repair dispatch notifications.",
        specs: ["GPS Timestamped Inspection Photos", "Automated Maintenance Ticketing", "Monthly Photometric Performance Reports"],
      },
    ],
    infrastructure: {
      facility: "National Operations Command & Fleet Depots",
      area: "4 Regional Logistics Hubs (NCR, Mumbai, Bengaluru, Kolkata)",
      equipment: [
        "12 Heavy Mobile Rigging Trucks with Hydraulic Cherry Pickers",
        "FLIR Industrial Thermal Imaging Cameras & Lux Spectrometers",
        "Ultrasonic Weld Flaw Detectors & Digital Torque Testers",
        "Pure-Water Reverse Osmosis Facade Wash Rigs",
        "Central 24/7 Operations Helpdesk & Automated Dispatch ERP",
      ],
    },
    projects: [
      {
        title: "Maruti Suzuki National Dealership SLA",
        client: "Maruti Suzuki India Ltd.",
        location: "450+ Dealerships Across 14 States",
        highlight: "Maintained 99.7% illumination uptime and semi-annual structural audits across all northern dealerships.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Cyclone Biparjoy Coastal Signage Restoration",
        client: "Petroleum & Telecom Infrastructure Consortium",
        location: "Gujarat & Western Coastal Highway Belt",
        highlight: "Mobilized 6 rapid-response teams within 24 hours to reinforce and restore 120+ damaged highway pylons.",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "National Airport Wayfinding Maintenance",
        client: "AAI & Private International Airport Consortium",
        location: "Delhi, Mumbai & Hyderabad Terminals",
        highlight: "Continuous preventative care and night-shift driver replacements for over 3,000 indoor & airfield signs.",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
      },
    ],
    leadership: {
      name: "Anil Kapoor",
      role: "Chief Operating Officer",
      quote:
        "Building a landmark sign is only half the battle. Preserving its brilliance under torrential monsoons, dust storms, and heatwaves is what defines brand longevity.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    },
    synergyRole: "24/7 National Maintenance, Illumination Health & Post-Installation SLA Care",
  },
  {
    id: "start-retail",
    name: "Start Retail",
    shortName: "Start Retail",
    category: "Store Build-Outs & P.O.P. Fixtures",
    tagline: "Turnkey Retail Showrooms, Shop-In-Shop Environments & Point-of-Purchase Fixtures",
    logo: "/logos/start-retail.svg",
    isSvg: true,
    color: "#FF5722",
    accentBg: "from-[#FF5722]/20 to-[#F5B82E]/10",
    heroImage:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    summary:
      "The dedicated commercial joinery, store fixture manufacturing, and retail rollout arm. Creating high-impact shop-in-shops, luxury boutique interiors, POS gondolas, and modular retail displays nationwide.",
    overview:
      "To bridge the gap between architectural signage and complete interior merchandising, Start Retail provides full-scale commercial store fit-outs and precision woodworking. Operating advanced thermoforming, automated edge-banding, and modular metal joinery, Start Retail has fitted over 12,000 retail storefronts across India.",
    mandate:
      "To transform raw retail footprints into magnetic branded environments that drive consumer dwell time and maximize sales conversion.",
    stats: [
      { label: "Stores Fitted", value: "12,000+", detail: "Pan-India Retail Stores" },
      { label: "POP Displays", value: "250K+", detail: "Shipped to Modern Trade" },
      { label: "Rollout Speed", value: "90 Days", detail: "500-Store Turnaround" },
      { label: "Woodcraft Floor", value: "25,000", detail: "Sq.Ft Automated Joinery" },
    ],
    capabilities: [
      {
        title: "Turnkey Store Build-Outs & Fit-Outs",
        description:
          "End-to-end showroom interiors including architectural wall cladding, suspended ceiling baffles, custom cash wraps, and fitting rooms.",
        specs: ["Commercial Melamine & Veneer Joinery", "Concealed Cable Management", "Zero-VOC Fire-Retardant Finishes"],
      },
      {
        title: "Modular Floor Display Units (FDUs) & Gondolas",
        description:
          "High-volume modular retail fixtures engineered for rapid flat-pack distribution and 10-minute in-store assembly by store staff.",
        specs: ["Heavy-Gauge Powder Coated Steel", "Adjustable Tempered Glass Shelves", "Integrated Magnetic Graphic Channels"],
      },
      {
        title: "Interactive Demo Kiosks & Audio/Tech Podiums",
        description:
          "Experiential consumer electronics kiosks with anti-theft mechanical locks, hidden power conduits, and integrated tablet enclosures.",
        specs: ["Solid Surface Corian Fabrication", "Tamper-Resistant Security Anchors", "Integrated 12V LED Edge Illumination"],
      },
      {
        title: "National Store Rollout Management",
        description:
          "Centralized BOQ estimation, batch manufacturing, and phased multi-city installation teams for nationwide retail re-branding campaigns.",
        specs: ["Single Point of Contact PM", "Dedicated Staging Warehouses", "Uniform Quality Across Tier 1 to Tier 4 Cities"],
      },
    ],
    infrastructure: {
      facility: "Dedicated Retail Joinery & Fixture Manufacturing Hub",
      area: "25,000 Sq. Ft. Facility within Greater NCR Plant",
      equipment: [
        "Homag Multi-Axis CNC Woodworking Machining Centers",
        "Automated High-Speed Edge Banders with PUR Waterproof Glue",
        "Vacuum Thermoforming Presses for Acrylic & Solid Surfaces",
        "Pressurized Dust-Free Lacquer & Polyurethane Spray Booths",
        "Automated Flat-Pack Carton Packaging & Shrink-Wrap Lines",
      ],
    },
    projects: [
      {
        title: "Samsung Brand Experience Showrooms",
        client: "Samsung India Electronics",
        location: "180 Flagship Stores Across Metros",
        highlight: "Fabricated high-gloss acrylic demonstration tables, device display pods, and illuminated brand backdrops.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Nestlé KitKat & Maggi Modern Trade POP Rollout",
        client: "Nestlé India Ltd.",
        location: "5,000 Supermarkets & Hypermarkets",
        highlight: "Designed, batch-manufactured and dispatched 5,000 heavy-duty corrugated and metal floor displays in 45 days.",
        image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Titan Eyeplus Boutique Store Rollouts",
        client: "Titan Company Ltd.",
        location: "95 Outlets Across North & West India",
        highlight: "Engineered ultra-clear optical display cabinetry with specialized anti-reflective glass and micro-LED lighting.",
        image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80",
      },
    ],
    leadership: {
      name: "Meera Gupta",
      role: "Head of Industrial Design & Retail Environments",
      quote:
        "Retail architecture is about sensory engagement. From the texture of the cash wrap to the precision lighting on merchandise, we craft spaces that convert footfall into loyalty.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    },
    synergyRole: "Commercial Store Fixtures, POS Merchandise Systems & Precision Joinery",
  },
  {
    id: "shock-innovation",
    name: "Shock Innovation",
    shortName: "Shock Innovation",
    category: "Smart IoT & Dynamic LED Illumination",
    tagline: "Intelligent Optical Systems, Dynamic Video Mesh & IoT Remote Telemetry",
    logo: "/logos/shock-innovation.svg",
    isSvg: true,
    color: "#0066FF",
    accentBg: "from-[#00D2FF]/20 to-[#0066FF]/10",
    heroImage:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    summary:
      "The high-tech electronics, IoT sensor, and dynamic LED engineering division. Revolutionizing signs with smart ambient dimming, solar-hybrid energy storage, remote thermal health diagnostics, and transparent LED video mesh.",
    overview:
      "As physical signage merges with digital intelligence, Shock Innovation leads the group’s R&D in optical physics and smart electronics. By engineering proprietary low-voltage LED drivers and cloud-connected telemetry boards, Shock Innovation slashes corporate power consumption by up to 45% while enabling real-time remote diagnostics from any smartphone.",
    mandate:
      "To electrify visual architecture with intelligent, sustainable, and connected optical technology that anticipates the smart cities of tomorrow.",
    stats: [
      { label: "Energy Cut", value: "Up to 45%", detail: "Optical Lens Efficiency" },
      { label: "IoT Nodes Live", value: "100K+", detail: "Real-Time Telemetry" },
      { label: "Weather Rating", value: "IP68", detail: "Extreme Submersion Proof" },
      { label: "R&D Patents", value: "4 Filed", detail: "Smart Driver Systems" },
    ],
    capabilities: [
      {
        title: "IoT Sensor Telemetry & Remote Diagnostics",
        description:
          "Compact embedded cellular/LoRaWAN modules that monitor sign current, voltage, LED temperature, and light output in real time.",
        specs: ["Instant Fault Push Notifications", "Automated Ambient Daylight Dimming", "Cloud Telemetry API for Corporate BMS"],
      },
      {
        title: "Solar-Hybrid Skyline Pylons",
        description:
          "Autonomous architectural pylons fitted with bifacial solar glass laminates and lithium-iron-phosphate (LiFePO4) battery buffers.",
        specs: ["Zero-Grid Carbon Footprint Option", "14-Hour Continuous Night Luminescence", "Intelligent Battery Charge Balancing"],
      },
      {
        title: "Transparent & Flexible LED Video Mesh",
        description:
          "Ultra-lightweight transparent LED glass facades and curved video walls that transform commercial glass buildings into active digital media.",
        specs: ["75% Optical Transparency", "Up to 6,500 Nits Outdoor Sunlight Viewable", "Ultra-Slim 8mm Profile"],
      },
      {
        title: "Custom High-Efficiency Optical LED Modules",
        description:
          "Patented 175° batwing optical lenses designed specifically for shallow letter depths, eliminating hot spots and reducing module count by 35%.",
        specs: ["Tier-1 Nichia/Osram Semiconductor Diodes", "MacAdam Ellipse 2-Step Color Binning", "100,000-Hour Rated Lifespan"],
      },
    ],
    infrastructure: {
      facility: "Advanced Optical Testing & Cleanroom Electronics Lab",
      area: "15,000 Sq. Ft. ESD-Protected Cleanroom",
      equipment: [
        "Yamaha High-Speed SMT Surface Mount Component Placement Lines",
        "Integrating Sphere Spectrophotometers for Spectral Flux Analysis",
        "Environmental Thermal Shock Chambers (-40°C to +85°C Cycle Testing)",
        "Automated Polyurethane Conformal Coating & Resin Injection Machines",
        "EMC/EMI Interference Testing Benches & Surge Test Rigs",
      ],
    },
    projects: [
      {
        title: "CyberCity Smart IoT Wayfinding Pylons",
        client: "DLF CyberCity Developers",
        location: "Gurugram Commercial Belt",
        highlight: "Deployed 24 solar-hybrid pylons with dynamic LED occupancy status and automated ambient dusk dimming.",
        image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Major Metro Terminal Transparent LED Curtain",
        client: "Delhi Metro Rail Corporation",
        location: "Major Transit Interchange",
        highlight: "Installed a 120 sq.m curved transparent LED mesh facade with 72% see-through clarity for passenger transit info.",
        image: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Bank HQ Zero-Carbon Illuminated Skyline Sign",
        client: "Leading National Private Bank",
        location: "BKC Financial District, Mumbai",
        highlight: "Engineered ultra-efficient low-voltage sky sign consuming only 1.2 kW, powered by rooftop solar tie-in.",
        image: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=800&q=80",
      },
    ],
    leadership: {
      name: "Vikram Singh",
      role: "Chief Technology Officer",
      quote:
        "The future of signage isn't static metal. It is dynamic, connected, and energy-neutral. Shock Innovation gives our architectural signs a brain and an eco-conscious heartbeat.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    },
    synergyRole: "Smart Optical Physics, Low-Power LED Electronics & IoT Telemetry Systems",
  },
  {
    id: "asilo",
    name: "Asilo",
    shortName: "Asilo",
    category: "Architectural Cladding & Kinetic Facades",
    tagline: "Engineered Exterior Cladding, Perforated Metal Skins & Acoustic Spatial Envelopes",
    logo: "/logos/asilo.svg",
    isSvg: true,
    color: "#D4AF37",
    accentBg: "from-[#D4AF37]/20 to-[#8C6D23]/10",
    heroImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    summary:
      "The specialized architectural envelope, solid metal cladding, and perforated facade division. Transforming mundane commercial structures into iconic sculptural landmarks with advanced rainscreen systems and acoustic envelopes.",
    overview:
      "Asilo was born out of client demand for cohesive building skins that seamlessly integrate signage into the very fabric of the architecture. Producing Class-A2 fire-rated aluminum composite paneling, zinc titanium rainscreens, and laser-perforated parametric screens, Asilo delivers monumental exterior envelopes for corporate towers, airports, and luxury hotels.",
    mandate:
      "To clothe monumental structures in durable, fire-safe, and visually arresting architectural metal skins that celebrate geometric art and structural resilience.",
    stats: [
      { label: "Cladding Built", value: "1.5M+", detail: "Sq.Ft Installed Nationally" },
      { label: "Fire Safety", value: "Class A2", detail: "Non-Combustible Mineral Core" },
      { label: "Wind Testing", value: "180 km/h", detail: "Severe Storm Certified" },
      { label: "Warranty", value: "15 Years", detail: "PVDF Fluropon Finish" },
    ],
    capabilities: [
      {
        title: "Solid Aluminum & Titanium-Zinc Rainscreens",
        description:
          "Open-joint ventilated architectural rainscreen cassettes engineered to eliminate moisture buildup and enhance thermal insulation.",
        specs: ["3mm Solid Anodized Aluminum 5052", "Zinc-Copper-Titanium Alloy", "Sub-Frame Adjustable Bracket Assemblies"],
      },
      {
        title: "Parametric CNC Perforated Kinetic Screens",
        description:
          "Custom algorithmic facade perforations creating striking daylight shadow patterns and integrated nighttime rear LED projection screens.",
        specs: ["High-Tonnage CNC Turret Punching", "Custom Geometric Hole Sizing (10%-60% Open Area)", "Integrated Acoustic Baffles"],
      },
      {
        title: "Monumental Portals & Cantilever Canopies",
        description:
          "Grand building entrance portals, geometric soffit cladding, and cantilevered drop-off canopies with integrated downlighting.",
        specs: ["Seamless Concealed Fastener Joints", "Heavy Steel Girt Support Trusses", "Factory-Prefinished 3-Coat PVDF"],
      },
      {
        title: "Acoustic Architectural Baffles & Wall Panels",
        description:
          "Interior sound-absorbing wall systems and micro-perforated acoustic ceiling fins engineered for noisy corporate atriums and auditorium spaces.",
        specs: ["NRC Rating > 0.85 Sound Absorption", "Eco-Friendly Recycled PET Acoustic Core", "Custom Woodgrain & Metallic Finishes"],
      },
    ],
    infrastructure: {
      facility: "Heavy Architectural Sheet Metal & Cladding Center",
      area: "20,000 Sq. Ft. Facility Dedicated to Facade Fabrication",
      equipment: [
        "LVD 220-Ton CNC Hydraulic Press Brakes (4-Meter Bending Capacity)",
        "Amada High-Speed CNC Turret Punch Presses with 58-Station Tooling",
        "Automated ACM Routing & Grooving Machines for Composite Panels",
        "Automated 3-Axis Stud Welding Stations for Structural Fasteners",
        "PVDF Coil Slitting & Automated Protective Film Laminating Line",
      ],
    },
    projects: [
      {
        title: "Aerocity International Hospitality Facade",
        client: "Luxury 5-Star Hotel Group",
        location: "IGI Airport Aerocity, New Delhi",
        highlight: "Engineered 45,000 sq.ft of champagne-gold anodized solid aluminum rainscreen cladding with seamless signage integration.",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "IT SEZ Monumental Perforated Entry Portal",
        client: "Embassy TechVillage",
        location: "Bengaluru Tech Corridor",
        highlight: "Fabricated a 28-meter high geometric perforated copper-composite entrance archway with interior LED illumination.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Metro Interchange Exterior Envelope",
        client: "Urban Rapid Transit Authority",
        location: "Kolkata East-West Metro",
        highlight: "Supplied Class-A2 fire-resistant exterior cladding panels for 4 elevated station concourse envelopes.",
        image: "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=800&q=80",
      },
    ],
    leadership: {
      name: "Elena Rostova",
      role: "Materials Director",
      quote:
        "A building’s skin is its public identity. Asilo fuses the rigors of civil structural engineering with the sculptural poetry of metal to create timeless facades.",
      image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80",
    },
    synergyRole: "Architectural Exterior Cladding, Kinetic Perforated Facades & Acoustic Envelopes",
  },
  {
    id: "robotics",
    name: "Robotics",
    shortName: "Robotics",
    category: "Automated CNC, Robotic Welding & Fiber Laser Tech",
    tagline: "Industrial 6-Axis Robotics, Automated Channel Bending & Micrometer Tooling",
    logo: "/logos/robotics.svg",
    isSvg: true,
    color: "#EAB308",
    accentBg: "from-[#EAB308]/20 to-[#374151]/10",
    heroImage:
      "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
    summary:
      "The advanced industrial robotics, 6-axis robotic welding, automated channel letter bending, and 12kW fiber laser center. The technological backbone delivering 0.05mm fabrication tolerances for the entire group.",
    overview:
      "To produce tens of thousands of complex 3D channel letters and massive steel gantry trusses with zero human error, the Robotics division operates an automated unmanned fabrication floor. Utilizing 6-axis robotic arm welding cells and dual-spindle aluminum benders, Robotics achieves 400% faster delivery cycles with aerospace-grade precision.",
    mandate:
      "To empower master craftsmen with industrial robotics, achieving micrometer-level fabrication velocity and unyielding structural perfection.",
    stats: [
      { label: "Fabrication Tolerance", value: "±0.05mm", detail: "Fiber Laser Precision" },
      { label: "Production Speed", value: "+400%", detail: "Over Manual Bending" },
      { label: "Laser Power", value: "12 kW", detail: "High-Speed Steel Cutting" },
      { label: "Robotic Workcells", value: "8 Units", detail: "Continuous Unmanned Runs" },
    ],
    capabilities: [
      {
        title: "High-Power 12kW Fiber Laser Metal Processing",
        description:
          "Ultra-fast precision cutting of stainless steel up to 30mm, aluminum up to 25mm, brass, and copper with zero thermal deformation or dross.",
        specs: ["Nitrogen Assist Ultra-Clean Edge", "Automatic Nozzle Changer & Sheet Loader", "Dual 4m x 2m Shuttle Tables"],
      },
      {
        title: "Automated Dual-Spindle Channel Letter Bending",
        description:
          "Robotic benders that notch, flange, and bend aluminum, stainless, and brass profiles into intricate script and serif letterforms in seconds.",
        specs: ["Automatic Flange Punching for Fast Assembly", "Profile Heights from 20mm to 300mm", "Perfect 1:1 CAD Vector Replication"],
      },
      {
        title: "6-Axis Robotic TIG/MIG Structural Welding",
        description:
          "Automated robotic welding workcells delivering hermetically sealed, uniform weld beads on heavy structural gantry trusses and baseplates.",
        specs: ["Continuous 360° Circular Seam Welding", "Zero Spatter Pulsed Arc Technology", "X-Ray / Ultrasonic Weld Integrity Testing"],
      },
      {
        title: "Liquid Acrylic Automated UV Polymerization",
        description:
          "Robotic dispensing of liquid acrylic resins with instantaneous high-intensity UV curing for rimless, crystal-clear 3D face-lit letters.",
        specs: ["100% Solid Liquid Acrylic (No Bubble Infill)", "Outdoor Non-Yellowing Optical Polymers", "IP67 Moisture-Sealed Letter Bodies"],
      },
    ],
    infrastructure: {
      facility: "Precision Automation & Robotic Machining Floor",
      area: "18,000 Sq. Ft. Heavy Machinery Hall within Main Plant",
      equipment: [
        "Bystronic 12kW Fiber Laser with Automated Sheet Storage Tower",
        "ABB & KUKA 6-Axis Industrial Robotic Welding Arms with Servo Positioners",
        "ChannelBender Pro High-Speed Dual-Tool Letter Fabricators",
        "Automated Liquid Acrylic Meter-Mix Vacuum Dispensing Gantry",
        "CMM (Coordinate Measuring Machine) Optical Tolerance Verification Cell",
      ],
    },
    projects: [
      {
        title: "High-Speed Rail Corridor Structural Gantries",
        client: "National High Speed Rail Corporation",
        location: "Mumbai - Ahmedabad Corridor",
        highlight: "Robotic welding of 80 heavy structural overhead sign gantries certified to withstand severe seismic and wind loads.",
        image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Hypermarket Chain 10,000-Letter Automated Run",
        client: "National Hypermarket Chain",
        location: "Pan-India Retail Outlets",
        highlight: "Produced 10,000 rimless liquid-acrylic channel letters within 21 days utilizing unmanned night runs.",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "International Airport Monumental Brass Emblems",
        client: "Bengaluru International Airport",
        location: "Terminal 2 Luxury Lounges",
        highlight: "Precision fiber-laser cutting of 6mm mirror-polished architectural brass emblems with 0.05mm tolerances.",
        image: "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=800&q=80",
      },
    ],
    leadership: {
      name: "Sunil Thathera",
      role: "Executive Director - Tooling & Robotics",
      quote:
        "Automation doesn't replace the craftsman—it gives the craftsman superpowers. With 0.05mm laser precision and robotic weld repeatability, we fabricate with unmatched perfection.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    },
    synergyRole: "Robotic Channel Bending, 12kW Fiber Laser Machining & 6-Axis Structural Welding",
  },
];
