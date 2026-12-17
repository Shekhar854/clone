export interface SubcategoryItem {
  title: string;
  description: string;
  tag?: string;
}

export interface WhatWeDoCategory {
  slug: string;
  sNo: number;
  title: string;
  shortTitle: string;
  shortDescription: string;
  fullText: string;
  additionalText?: string;
  image: string;
  galleryImages: { url: string; caption: string }[];
  subcategories: SubcategoryItem[];
  clientsAndEvents?: string[];
  specifications: { label: string; value: string }[];
  badge: string;
  keyStats: { label: string; value: string }[];
}

export const whatWeDoCategories: WhatWeDoCategory[] = [
  {
    sNo: 1,
    slug: "design-consultancy-services",
    title: "Design & Consultancy Services",
    shortTitle: "Design & Consultancy",
    shortDescription:
      "End-to-end architectural signage planning, brand feasibility audits, 3D photorealistic mockups, and CAD/BIM structural engineering.",
    fullText:
      "SignAge Group supplies world-class design and consultancy services, going hand in hand with Architects, Builders, Marketing, and Procurement departments to deliver projects of international calibre. We employ a consultation-led approach at the very beginning of each project to assess potential challenges, treat brand design personality as top priority, and define clear engineering goals.\n\nFrom concept sketches and material specification to structural wind-load calculations and nationwide rollout schedules, our in-house industrial design and technical drafting team bridges the gap between creative vision and real-world durability.",
    additionalText:
      "Our nationwide partner network ensures consistent execution across India. We provide single-point accountability for site surveys, multi-location feasibility studies, regulatory approvals, and value engineering.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    badge: "Consultancy & Design",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
        caption: "Architectural Signage Blueprinting & 3D Prototyping",
      },
      {
        url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
        caption: "CAD/BIM Engineering & Structural Stress Analysis",
      },
      {
        url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
        caption: "Corporate Headquarters Wayfinding Strategy",
      },
      {
        url: "https://images.unsplash.com/photo-1542744094-3a317272018a?auto=format&fit=crop&w=800&q=80",
        caption: "Multi-Location National Feasibility Audits",
      },
    ],
    subcategories: [
      {
        title: "Site Surveys & Geometric Audits",
        description:
          "Comprehensive physical and drone-assisted site measurements, line-of-sight analysis, and electrical hookup verification.",
        tag: "Pre-Build",
      },
      {
        title: "Wayfinding Master Planning",
        description:
          "Strategic crowd flow analysis, pedestrian circulation mapping, and hierarchical information architecture for complex campuses.",
        tag: "Wayfinding",
      },
      {
        title: "3D Visual Renders & Mockups",
        description:
          "Photorealistic daytime and nighttime illumination renders integrated directly into building architectural elevations.",
        tag: "Visualization",
      },
      {
        title: "Material Engineering & Prototyping",
        description:
          "Prescribing metals, polymers, LEDs, and weatherproofing coatings for extreme ambient heat, monsoons, and coastal corrosion.",
        tag: "Engineering",
      },
      {
        title: "Brand Standards & Compliance Audit",
        description:
          "Strict Pantone color management, font fidelity, and municipal outdoor signage regulation compliance across states.",
        tag: "Compliance",
      },
    ],
    clientsAndEvents: [
      "BCCI / IPL Stadiums",
      "Commonwealth Games 2010",
      "Maruti Suzuki India",
      "Formula 1 Indian GP",
      "Airtel Pan-India",
      "Hero MotoCorp",
    ],
    specifications: [
      { label: "Software Suites", value: "AutoCAD, SolidWorks, Revit, Adobe CC, Rhino 3D" },
      { label: "Turnaround Time", value: "Concept sketches in 48 hrs; full engineering specs in 5 days" },
      { label: "Regulatory Support", value: "Municipal permissions, wind load certification, green building (IGBC/LEED)" },
      { label: "Prototyping", value: "In-house 1:1 scale mockups and lighting trials" },
    ],
    keyStats: [
      { label: "Projects Planned", value: "500+" },
      { label: "Pan-India Network", value: "28 States" },
      { label: "CAD Engineers", value: "25+ Experts" },
      { label: "Turnaround Speed", value: "72 Hours" },
    ],
  },
  {
    sNo: 2,
    slug: "architectural-signs-wayfinding",
    title: "Architectural Sign & Way Finding Systems",
    shortTitle: "Architectural & Wayfinding",
    shortDescription:
      "World-class signage and wayfinding systems for Corporate HQs, Airports, Hospitals, Universities, Hotels, and Mega Malls.",
    fullText:
      "SignAge Group supplies world class Signage and Way Finding systems to various Corporate buildings, Shops, Hospitals, clinics, Airports, Railway / bus stations, Hotels, Universities, Colleges, Shopping malls, Parking lots, Industrial zones, and Recreational & sports zones.\n\nThe applications are enormous and we go hand in hand with Architects, Builders, Marketing, and Procurement departments to deliver projects of international calibre with our in-house designing and consultancy team. Whether illuminated or non-illuminated, high-level sky signs or subtle tactile room markers, every piece is manufactured to precision tolerance.",
    additionalText:
      "Our architectural systems encompass Totems, Pylons, LED Channel Letters, Façade Signs, Welcome Portals, Reception Desks, Projecting Signs, Wall-Mounted Identifiers, Suspended directional grids, 3D Product Replicas, Augmented Reality integrations, Camcarpets, and experiential brand installations.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    badge: "Flagship Division",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
        caption: "High-Rise Sky Signs & Corporate Building Identification",
      },
      {
        url: "https://images.unsplash.com/photo-1541888946425-d0fbb186156f?auto=format&fit=crop&w=800&q=80",
        caption: "Precision Stainless Steel Totem Pylons",
      },
      {
        url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80",
        caption: "Corporate Reception Desks & 3D Backlit Letters",
      },
      {
        url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
        caption: "Airport & Transit Directional Suspended Grids",
      },
    ],
    subcategories: [
      {
        title: "Totem & Monolith Pylons",
        description:
          "Freestanding structural landmarks engineered with internal steel sub-frames, composite cladding, and energy-efficient LED halo illumination.",
        tag: "Landmark",
      },
      {
        title: "Channel Letters (LED & Neon)",
        description:
          "Precision computer-routed aluminum, brass, or stainless steel return letters with cast acrylic faces and high-CRI waterproof LEDs.",
        tag: "Illuminated",
      },
      {
        title: "Façade & Building Sky Signs",
        description:
          "High-level structural signs engineered for extreme wind shear at heights over 100 meters with certified anchor testing.",
        tag: "High-Altitude",
      },
      {
        title: "Welcome & Campus Entry Signs",
        description:
          "Impressive entry monuments combining architectural masonry, Corten steel, laser-cut acrylic, and dynamic LED wash lighting.",
        tag: "Campus",
      },
      {
        title: "Reception & Corporate Lobby Signs",
        description:
          "Jewelry-grade metal finishing including mirror polish, brushed titanium, satin brass, and tempered optical back-painted glass.",
        tag: "Lobby",
      },
      {
        title: "Projecting & Cantilever Signs",
        description:
          "Double-sided perpendicular wall signs providing maximum pedestrian sightline recognition along shopping arcades and corridors.",
        tag: "Exterior",
      },
      {
        title: "Wall Mounted & Door Identifiers",
        description:
          "Modular directory systems, ADA tactile and Braille compliant room signs, and interchangeable magnetic acrylic slots.",
        tag: "Interior",
      },
      {
        title: "Suspended & Hanging Wayfinding",
        description:
          "Ultra-slim lightweight aluminum extrusion hanging signs with tension cable mounts for airports, malls, and railway terminals.",
        tag: "Transit",
      },
      {
        title: "3D Product Replicas & Inflatables",
        description:
          "Oversized 3D sculptural brand icons, fiberglass giant replicas, experiential inflatables, and camcarpet stadium turf graphics.",
        tag: "Experiential",
      },
      {
        title: "Digital & Ambient Displays",
        description:
          "Interactive touch-wayfinding kiosks, ultra-fine pitch LED digital signage, and augmented reality guidance points.",
        tag: "Digital",
      },
    ],
    clientsAndEvents: [
      "Delhi International Airport (DIAL)",
      "DLF CyberCity IT Parks",
      "Max Healthcare & Fortis Hospitals",
      "Marriott & Taj Luxury Hotels",
      "Amity & Ashoka Universities",
      "Select CITYWALK Mall",
    ],
    specifications: [
      { label: "Core Substrates", value: "Stainless Steel 304/316, Aircraft Aluminum, Brass, ACM, Cast Acrylic" },
      { label: "LED Modules", value: "Samsung / Osram IP67 waterproof with 50,000+ hour operational lifespan" },
      { label: "Finishes", value: "PVDF Coating, PVD Titanium Coating, Anodized, Automotive Two-Pack Polyurethane" },
      { label: "Compliance", value: "National Building Code (NBC), ADA / Accessibility Guidelines, CE Certified" },
    ],
    keyStats: [
      { label: "Totems Installed", value: "3,500+" },
      { label: "Campuses Branded", value: "180+" },
      { label: "Illumination Life", value: "50,000 hrs" },
      { label: "Wind Rating", value: "Up to 180 km/h" },
    ],
  },
  {
    sNo: 3,
    slug: "traffic-safety-sign-systems",
    title: "Traffic & Safety Sign Systems",
    shortTitle: "Traffic & Safety Signs",
    shortDescription:
      "High-performance retro-reflective highway, airstrip, railway, and industrial safety signage engineered to MoRTH and IRC standards.",
    fullText:
      "SignAge Group offers a wide range of high-performance retro reflective signage and marking solutions for improved traffic management as well as enhanced motorist, pedestrian, and occupational safety.\n\nThis being one of the most critical portions of our work, we believe that our installation crews have the necessary equipment, specialized knowledge, and safety certifications to carry out every job in demanding environments. Whether it be a seemingly dangerous working height or a massive highway gantry installation, we plan in advance for powered access, mobile scaffolds, and specialized tower wagons.",
    additionalText:
      "Large or small, illuminated or retro-reflective, from full national highway re-brands to one-off emergency fascias, we measure, install, maintain, and de-install everything to the highest safety and regulatory standards. We are acutely aware that when installing signage on busy corridors, the biggest challenge is minimizing disruption to the day-to-day operations of traffic and businesses. With this in mind, we deploy out-of-hours shifts, traffic diversions, safety barriers, and strict OSHA-compliant rigging.",
    image:
      "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=1200&q=80",
    badge: "Certified Safety",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=800&q=80",
        caption: "Overhead Highway Gantries & Retro-Reflective Signage",
      },
      {
        url: "https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=800&q=80",
        caption: "Expressway Cantilever Traffic Directional Markers",
      },
      {
        url: "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=800&q=80",
        caption: "Airport Runway Taxiway Guidance & High-Visibility Signs",
      },
      {
        url: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80",
        caption: "Industrial Plant Safety & OSHA Compliant Regulatory Boards",
      },
    ],
    subcategories: [
      {
        title: "Highways & Expressways Gantries",
        description:
          "Full-width overhead and butterfly cantilever gantries engineered for multi-lane national highways with Microprismatic Type XI sheeting.",
        tag: "Highways",
      },
      {
        title: "Airstrips & Runway Signage",
        description:
          "Mandatory instruction signs, taxiway location markers, and distance-remaining boards compliant with DGCA and ICAO regulations.",
        tag: "Aviation",
      },
      {
        title: "Railways & Metro Safety Systems",
        description:
          "Platform identification, high-voltage hazard markers, emergency exit routes, and trackside signals built for Indian Railways & DMRC.",
        tag: "Railways",
      },
      {
        title: "Multi-Level Parking Management",
        description:
          "High-visibility reflective clearance bars, directional overhead arrows, stall numbering, and pedestrian zebra crossing guidance.",
        tag: "Parking",
      },
      {
        title: "Petrol Pumps & Fuel Stations",
        description:
          "Hazardous area flame-proof canopy fascia graphics, price LED changers, no-smoking warnings, and entry/exit safety monoliths.",
        tag: "Fuel Retail",
      },
      {
        title: "Tourism & Heritage Trail Markers",
        description:
          "Weather-resistant interpretive cultural signs, hiking trail distance indicators, and UNESCO heritage site markers.",
        tag: "Tourism",
      },
      {
        title: "Retro-Reflective Sheeting (Type IV/IX/XI)",
        description:
          "Authorized converters of 3M / Avery Dennison Diamond Grade prismatic sheeting with 10-year field reflectivity guarantees.",
        tag: "Materials",
      },
      {
        title: "Pre & Post Installation Mockups",
        description:
          "Digital night simulation, photometric lux assessments, and structural anchoring stress reports before civil deployment.",
        tag: "Engineering",
      },
      {
        title: "Emergency & Workplace Safety",
        description:
          "Photoluminescent glow-in-the-dark evacuation maps, fire safety boards, chemical hazard placards, and PPE mandatory alerts.",
        tag: "OSHA",
      },
      {
        title: "Site Surveys & Geometric Alignment",
        description:
          "Road curve curvature auditing, stopping sight distance (SSD) optimization, and GPS mapping of milestone assets.",
        tag: "Surveys",
      },
    ],
    clientsAndEvents: [
      "National Highways Authority of India (NHAI)",
      "Delhi Metro Rail Corporation (DMRC)",
      "Indian Oil & Bharat Petroleum Fuel Stations",
      "Yamuna & Mumbai-Pune Expressways",
      "Larsen & Toubro (L&T) Infrastructure",
      "Ministry of Tourism Heritage Corridors",
    ],
    specifications: [
      { label: "Reflective Grades", value: "ASTM D4956 Type IV (High Intensity), Type IX, Type XI (Diamond Grade)" },
      { label: "Base Metals", value: "3mm Aluminum Composite Panels (ACP) / 2mm GI Sheets with epoxy primer" },
      { label: "Structural Framing", value: "Hot-dip galvanized mild steel IS 2062 Grade trusses and vertical columns" },
      { label: "Regulatory Norms", value: "IRC:67-2012, MoRTH Section 800, ICAO Annex 14 compliant" },
    ],
    keyStats: [
      { label: "Highway KM Signed", value: "12,000+ km" },
      { label: "Gantries Erected", value: "1,200+" },
      { label: "Warranty Period", value: "Up to 10 Years" },
      { label: "Safety Incidents", value: "Zero (Zero LTI)" },
    ],
  },
  {
    sNo: 4,
    slug: "sports-entertainment-events",
    title: "Sports & Entertainment Events Look & Feel",
    shortTitle: "Sports & Events Branding",
    shortDescription:
      "End-to-end tournament look & feel for mega sports events: Commonwealth Games 2010, Formula 1 Indian GP, ICC Champions Trophy, and IPL venues.",
    fullText:
      "SignAge Group has been instrumental in dressing and delivering some of the biggest sporting and entertainment events in India—including the Commonwealth Games 2010, three consecutive seasons of the Formula 1 Indian Grand Prix, ICC Champions Trophy 2006, Avantha Masters Golf, and high-stakes cricket tournaments.\n\nWe offer an unmatched range of turnkey event branding products: External Wayfinding, Internal Venue Dressing, Flags & Hardware systems, In-Stadia Perimeter Boards, Grand Entrance Arches, Winner Podiums, Media Backdrops, LED VideoWalls, Giveaways, Goodie Bags, and Ceremonial Presentation Dummy Keys & Cheques.",
    additionalText:
      "Supported by our pan-India production facilities and rapid response installation crews, we can transform an empty multi-venue stadium into an internationally branded broadcast spectacle within 72 hours, adhering strictly to global broadcaster and governing body guidelines.",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80",
    badge: "Official Tournament Partner",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80",
        caption: "Cricket Stadium Perimeter Dressing & Dugout Wraps",
      },
      {
        url: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
        caption: "XIX Commonwealth Games Multi-Venue Look & Feel",
      },
      {
        url: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80",
        caption: "ICC Champions Trophy Media Center & Press Conference Backdrops",
      },
      {
        url: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80",
        caption: "Formula 1 Indian Grand Prix Paddock & Track Dressing",
      },
    ],
    subcategories: [
      {
        title: "In-Stadia Branding & Tier Dressing",
        description:
          "Stadium upper/lower tier seat wraps, boundary foam wedges, perimeter board systems, and sight screen branding.",
        tag: "In-Stadia",
      },
      {
        title: "External & Internal Event Wayfinding",
        description:
          "Turnkey spectator crowd flow signage, gate identifiers, ticket color-coded directional totems, and VIP parking passes.",
        tag: "Wayfinding",
      },
      {
        title: "Flags & Structural Hardware",
        description:
          "Teardrop flags, telescopic national flag masts, wind-resistant feather banners, and aluminum truss suspension grids.",
        tag: "Flags",
      },
      {
        title: "Entrance Arches & Welcome Portals",
        description:
          "Monumental 3D structural entry portals welcoming hundreds of thousands of spectators at stadiums and concert arenas.",
        tag: "Arches",
      },
      {
        title: "Winner Podiums & Medal Ceremonies",
        description:
          "Precision-fabricated podiums, stage fascias, award presentation backdrops, ribbon cutting sets, and medal trays.",
        tag: "Ceremony",
      },
      {
        title: "Press Walls & Media Backdrops",
        description:
          "Anti-glare, non-reflective matte fabric tension backdrops engineered specifically for 4K broadcast television cameras.",
        tag: "Broadcast",
      },
      {
        title: "Player Dugouts & Team Benches",
        description:
          "Custom canopy shelters, ergonomic leatherette player dugout wraps, and technical official booth graphics.",
        tag: "Players",
      },
      {
        title: "VideoWalls & Digital Stage Fascias",
        description:
          "Curved high-resolution outdoor LED video wall surrounds, stage risers, DJ booth wraps, and dynamic digital scoring fascias.",
        tag: "Stage",
      },
      {
        title: "Ceremonial Presentation Cheques & Keys",
        description:
          "Oversized acrylic presentation dummy cheques, vehicle handover 3D golden keys, trophy plinths, and VIP souvenirs.",
        tag: "Presentation",
      },
      {
        title: "Giveaways, Cheering Gear & Goodie Bags",
        description:
          "Branded 4's & 6's cheer sticks, foam fingers, tournament wristbands, merchandise bags, and sponsor giveaway collateral.",
        tag: "Fan Gear",
      },
    ],
    clientsAndEvents: [
      "XIX Commonwealth Games 2010 (All Venues)",
      "Formula 1 Indian Grand Prix (3 Seasons at BIC)",
      "ICC Champions Trophy 2006",
      "Avantha Masters European Tour Golf",
      "IPL Cricket Stadium Franchises",
      "Hero Hockey India League",
    ],
    specifications: [
      { label: "Fabric Tech", value: "Anti-glare tension fabric, fire-retardant B1/M1 certified vinyl, heavy-duty mesh" },
      { label: "Rapid Turnaround", value: "Full 60,000-seat stadium transformation delivered in under 72 hours" },
      { label: "Broadcast Compliance", value: "Strict Pantone color consistency under 2,000+ Lux broadcast stadium floodlights" },
      { label: "Weatherproofing", value: "UV-stable inks guaranteed not to run during sudden downpours or heavy wind" },
    ],
    keyStats: [
      { label: "Stadiums Dressed", value: "45+ Venues" },
      { label: "Global Tournaments", value: "25+ Major Cups" },
      { label: "Broadcast Viewers", value: "1 Billion+" },
      { label: "Installation Speed", value: "72-Hour Turnaround" },
    ],
  },
  {
    sNo: 5,
    slug: "pop-displays-retail-store-build-outs",
    title: "P.O.P. Displays & Retail Store Build Outs",
    shortTitle: "P.O.P. & Retail Store Build Outs",
    shortDescription:
      "Bespoke commercial case goods, shop-in-shop retail buildouts, custom cabinetry, display gondolas, and nationwide store rollouts.",
    fullText:
      "To complete your merchandising and national store rollout needs, SignAge Group now offers a wide variety of commercial case goods and complete retail store build outs. With years of complex fabrication and custom signage work experience, SignAge Group has extended its fabrication shop to include store build outs and precision woodworking for a variety of industries: restaurant/food service, healthcare, retail, hospitality, and corporate.\n\nWe can work from existing architectural designs or provide turnkey design and value engineering services. Our woodworking fabrication experts have decades of expertise in construction, thermoforming, painting, finishing, and nationwide on-site installation.",
    additionalText:
      "Our commercial case goods and interior décor products include Cabinetry (Wall or Freestanding Shelving), Wall Units, Tables, Benches, Custom Builds Store Rollouts, Bars, Reception Desks, Cashier Counters, Food Bars, Podiums, Trash Receptacles, and Freestanding Kiosks.\n\nWe have engineered and rolled out high-impact P.O.P. displays across India for market-leading consumer brands including Orbit, Mr Clear, Nestlé KitKat, SanDisk, Maggi, and thousands of automotive dealerships.",
    image:
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80",
    badge: "Retail Manufacturing",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80",
        caption: "Custom POP Merchandising Displays & Modular End-Caps",
      },
      {
        url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
        caption: "Turnkey Retail Store Build Out & Fixture Fabrication",
      },
      {
        url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80",
        caption: "Architectural Woodworking, Cabinetry & Freestanding Shelving",
      },
      {
        url: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=800&q=80",
        caption: "Hospitality Counters, Food Bars & Commercial Cash Wraps",
      },
    ],
    subcategories: [
      {
        title: "Cabinetry & Modular Shelving",
        description:
          "Wall-mounted or freestanding precision cabinetry, powder-coated metal slotted brackets, and illuminated display glass shelves.",
        tag: "Cabinetry",
      },
      {
        title: "Shop-in-Shop Brand Corners",
        description:
          "Turnkey branded enclosures within multi-brand department stores and malls with integrated lighting, flooring, and visual headers.",
        tag: "Shop-in-Shop",
      },
      {
        title: "Reception Desks & Cash Wraps",
        description:
          "Ergonomic, heavy-duty transaction counters with solid surface Corian, natural veneer finishes, and concealed wire chases.",
        tag: "Counters",
      },
      {
        title: "Freestanding POP Display Units",
        description:
          "High-volume floor display units (FDUs), side-wings, and counter displays engineered for rapid flat-pack assembly in retail outlets.",
        tag: "POP Merchandisers",
      },
      {
        title: "End-Caps & Gondola Headers",
        description:
          "Eye-level supermarket aisle end-caps with dynamic LED illumination, thermoformed product trays, and magnetic graphic changes.",
        tag: "Supermarket",
      },
      {
        title: "Custom Woodworking & Solid Surface",
        description:
          "Decades of artisan craftsmanship combining multi-axis CNC routers, precision edge-banding, PU lacquering, and Corian joints.",
        tag: "Woodworking",
      },
      {
        title: "Interactive Digital Experience Kiosks",
        description:
          "Commercial tablet housings, touchscreen product demonstrators, barcode scanners, and concealed sound systems.",
        tag: "Interactive",
      },
      {
        title: "Food Bars, Podiums & Hospitality Units",
        description:
          "Commercial food-grade stainless steel interior lining with custom external wood slatted finishes for cafes, food courts, and bars.",
        tag: "Hospitality",
      },
      {
        title: "Trash Receptacles & Interior Enclosures",
        description:
          "Custom architectural recycling stations, fire extinguisher surrounds, and directional aesthetic column wraps.",
        tag: "Case Goods",
      },
      {
        title: "National Store Rollout Logistics",
        description:
          "Simultaneous store fitouts across 500+ locations with synchronized delivery, overnight installation, and photo sign-off.",
        tag: "Rollout",
      },
    ],
    clientsAndEvents: [
      "Nestlé KitKat & Maggi Displays",
      "Orbit & Wrigley Chewing Gum Stands",
      "SanDisk Retail Flash Memory Kiosks",
      "Mr Clear Automotive Care Racks",
      "Maruti Suzuki Arena Showrooms",
      "Hero MotoCorp Premium Dealerships",
    ],
    specifications: [
      { label: "Fabrication Materials", value: "Commercial Grade Marine Plywood, HDF, Acrylic, Corian Solid Surface, Mild Steel" },
      { label: "Finishing Capabilities", value: "Automotive PU Gloss/Matte, Melamine Polish, Powder Coating, Natural Wood Veneer" },
      { label: "Packaging", value: "Drop-tested export-grade flat packaging with customized toolless assembly hardware" },
      { label: "Batch Capacity", value: "5,000+ display units per month from our automated facility" },
    ],
    keyStats: [
      { label: "POP Units Deployed", value: "250,000+" },
      { label: "Retail Stores Fitted", value: "12,000+" },
      { label: "Production Plant", value: "65,000 sq.ft." },
      { label: "Monthly Output", value: "5,000+ Units" },
    ],
  },
  {
    sNo: 6,
    slug: "commercial-graphics-large-format-printing",
    title: "Commercial Graphics / Large Format Digital Printing",
    shortTitle: "Commercial Graphics & Printing",
    shortDescription:
      "Super-wide format UV, latex, and eco-solvent printing for building wraps, OOH billboards, window graphics, and retail campaigns.",
    fullText:
      "SignAge Group has partnered with various leading design, advertising, and marketing firms for years, delivering large format prints to its discerning clientele. With your art and design expertise combined with our many years of print experience, we work together to create astonishing finished prints on an unmatched variety of flexible and rigid substrates.\n\nWe do understand that it’s more than just a sign or display; it’s art, branding, and inspiration. You describe how and where it will be used, and we prescribe the material. No matter how challenging, there are no limits to the solutions provided by SignAge Group. Versatility is our distinction. We are leading the way in the evolution of large format printing – more than just colors and materials – it’s your masterpiece.",
    additionalText:
      "SignAge Group provides a single-point-of-contact Project Manager responsible for national roll-outs to ensure that your branding is consistent, on time, and on budget. Whether a large commercial corporation with national presence or a small local business, now you can breathe easier about your next branding or re-branding project with the backup of our pan-India presence through our partner network.\n\nWe lead sustainable production initiatives: eco-friendly UV-curable inks, PVC-free fabric recycling, zero child labour, and certified occupational safety drives.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    badge: "Super-Wide Digital Tech",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
        caption: "Super-Wide 5-Meter Industrial UV Roll-to-Roll Printing",
      },
      {
        url: "https://images.unsplash.com/photo-1542744094-3a317272018a?auto=format&fit=crop&w=800&q=80",
        caption: "Mega Building Façade Wraps & Outdoor Billboards",
      },
      {
        url: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80",
        caption: "Retail Storefront Window Graphics & One-Way Vision Films",
      },
      {
        url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
        caption: "Seamless Silicone Edge Graphic (SEG) Fabric Lightboxes",
      },
    ],
    subcategories: [
      {
        title: "Out-of-Home (OOH) Billboards",
        description:
          "Seamless heavy-duty frontlit and backlit PVC flex banners engineered for large unipoles, highway billboards, and bridge panels.",
        tag: "OOH",
      },
      {
        title: "Architectural Building Façade Wraps",
        description:
          "Oversized breathable wind-mesh banners and adhesive vinyl wraps that transform skyscraper exteriors into monumental billboards.",
        tag: "Façade",
      },
      {
        title: "Window & Glass Vision Films",
        description:
          "Perforated one-way vision graphics, frosted privacy vinyl, optically clear films, and solar heat reduction decorative graphics.",
        tag: "Window",
      },
      {
        title: "Heavy-Duty Floor Graphics & Decals",
        description:
          "High-traffic anti-slip R10/R11 certified textured laminates for airport terminals, retail malls, and event arenas.",
        tag: "Floor",
      },
      {
        title: "Ambient & Elevator Door Wraps",
        description:
          "Scratch-resistant commercial vinyl wraps transforming elevator doors, escalator glass, and column corridors into branding touchpoints.",
        tag: "Ambient",
      },
      {
        title: "Seamless Fabric Lightbox Displays (SEG)",
        description:
          "Dye-sublimation tension fabric with silicone edge gaskets inserted into ultra-thin LED lightboxes for ripple-free luxury displays.",
        tag: "Fabric Lightbox",
      },
      {
        title: "Eco-Friendly UV & Latex Printing",
        description:
          "GREENGUARD Gold certified odorless inks suitable for healthcare and school interiors, completely free from hazardous air pollutants (HAPs).",
        tag: "Green Print",
      },
      {
        title: "Rigid Direct-to-Substrate Flatbed Printing",
        description:
          "Printing direct to wood, glass, aluminum, acrylic, foam board, and acoustic panels up to 50mm thickness with white and varnish inks.",
        tag: "Flatbed",
      },
      {
        title: "Pan-India Simultaneous Campaign Rollouts",
        description:
          "Synchronized printing, kitting, and distribution from regional production hubs ensuring a single unified national launch day.",
        tag: "Campaigns",
      },
      {
        title: "Color Calibration & ISO Standards",
        description:
          "Strict spectrophotometer calibration guaranteeing exact corporate Pantone fidelity across different substrates and machines.",
        tag: "Color Match",
      },
    ],
    clientsAndEvents: [
      "Airtel 4G National Campaign Rollout",
      "Vodafone High-Impact Unipoles",
      "Samsung Electronics In-Store Banners",
      "Coca-Cola Ambient OOH",
      "Amazon India City-Wide Launches",
      "Maruti Suzuki Arena Dealer Networks",
    ],
    specifications: [
      { label: "Print Widths", value: "Up to 5 Meters (16.4 Feet) seamless roll-to-roll; unlimited length" },
      { label: "Ink Technologies", value: "LED UV-Curable, Water-Based HP Latex, Eco-Solvent, Dye-Sublimation" },
      { label: "Resolution", value: "Photorealistic up to 1440 DPI with variable drop technology" },
      { label: "Outdoor Durability", value: "Up to 5-year outdoor UV resistance with protective liquid or film laminates" },
    ],
    keyStats: [
      { label: "Daily Print Capacity", value: "50,000+ sq.ft." },
      { label: "Super-Wide Printers", value: "18+ Machines" },
      { label: "National Hubs", value: "Pan-India" },
      { label: "Pantone Accuracy", value: "Delta E < 1.5" },
    ],
  },
  {
    sNo: 7,
    slug: "vehicle-fleet-graphics",
    title: "Vehicle & Fleet Graphics Branding",
    shortTitle: "Vehicle & Fleet Graphics",
    shortDescription:
      "High-durability cast vinyl wraps and livery for Corporate Cars, Inter-City Buses, Logistics Trucks, Aircraft, Helicopters, and Delivery Bikes.",
    fullText:
      "Transform your corporate and transport fleet into dynamic high-visibility brand ambassadors that generate millions of impressions daily. SignAge Group engineers premium vehicle wrap graphics, commercial transit livery, and precision vinyl graphics for corporate car fleets, inter-city bus fleets, logistics trucks, aircraft, helicopters, bikes, and scooters.\n\nUtilizing premium cast automotive wrapping films, optically clear over-laminates, and precision digital contour cutting, our graphics withstand intense weather, high-speed wind shearing, regular commercial pressure washing, and heavy UV exposure without peeling, bubbling, or fading.",
    additionalText:
      "Our nationwide certified installation teams can brand single executive vehicles or mobilize across regional logistics depots to wrap thousands of commercial trucks on-site. Every installation includes surface decontamination, heat post-heating of recesses, and full manufacturer warranty coverage.",
    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
    badge: "Fleet & Transit",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80",
        caption: "Corporate Executive Car Fleet Full Body Cast Wraps",
      },
      {
        url: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80",
        caption: "Transit & Inter-City Passenger Bus Fleet Livery",
      },
      {
        url: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
        caption: "National Logistics Fleet Container & Box Truck Wraps",
      },
      {
        url: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
        caption: "Aviation Aircraft & Helicopter Exterior Brand Markings",
      },
    ],
    subcategories: [
      {
        title: "Corporate Car Fleet Wraps",
        description:
          "Sleek full or partial vehicle wraps for sales, executive, and service fleets with seamless edge wrapping and zero paint damage.",
        tag: "Cars",
      },
      {
        title: "Inter-City & Transit Bus Branding",
        description:
          "Massive full bus side wraps, back king panels, and perforated one-way window film covering daily metropolitan transit routes.",
        tag: "Buses",
      },
      {
        title: "Logistics Trucks & Container Trailers",
        description:
          "Heavy-duty cast vinyl engineered to bond over complex rivets, corrugated container ribs, and heavy roll-up doors.",
        tag: "Trucks",
      },
      {
        title: "Aeroplane & Aircraft Livery",
        description:
          "Aviation-certified exterior vinyl films approved for sub-zero high-altitude temperatures and aerodynamic wind resistance.",
        tag: "Aeroplane",
      },
      {
        title: "Helicopter Exterior Markings",
        description:
          "Precision-cut corporate logos, registration tail numbers, and high-visibility contrast livery for private and charter helicopters.",
        tag: "Helicopter",
      },
      {
        title: "Delivery Bikes & Two-Wheeler Fleets",
        description:
          "Durable vinyl wraps for delivery motorcycles, quick-commerce scooters, and custom thermoformed delivery box branding.",
        tag: "Bikes & Scooters",
      },
      {
        title: "Reflective Conspicuity Safety Tape",
        description:
          "MoRTH-mandated retro-reflective contour marking tape for heavy commercial transport vehicles for nighttime highway safety.",
        tag: "Safety",
      },
      {
        title: "On-Site Depot Installation Teams",
        description:
          "Mobile certified wrap crews equipped to travel directly to client logistics hubs and distribution centers nationwide.",
        tag: "On-Site",
      },
    ],
    clientsAndEvents: [
      "Delhi Police Emergency Response Vehicles",
      "E-Commerce & Quick Commerce Delivery Fleets",
      "Intercity Volvo & Scania Bus Operators",
      "FMCG Distribution Logistics Fleets",
      "Formula 1 Team Support Vehicles",
      "Corporate Executive Fleet Programs",
    ],
    specifications: [
      { label: "Film Technology", value: "3M Controltac / Avery Dennison Supreme Cast with Comply micro-channel air release" },
      { label: "Over-Laminate", value: "Cast optical gloss/matte UV laminate providing scratch and petrol resistance" },
      { label: "Removal Guarantee", value: "Clean, residue-free removal within 5 years with zero OEM paint peeling" },
      { label: "Warranty", value: "3 to 5 years manufacturer backed exterior warranty" },
    ],
    keyStats: [
      { label: "Vehicles Wrapped", value: "15,000+" },
      { label: "Truck Fleets", value: "4,500+" },
      { label: "Depot Wrap Crews", value: "20+ Mobile Teams" },
      { label: "Film Warranty", value: "5 Years" },
    ],
  },
  {
    sNo: 8,
    slug: "beautification-public-art-projects",
    title: "Beautification & Public Art Projects",
    shortTitle: "Beautification & Public Art",
    shortDescription:
      "Urban beautification, landmark graffiti street art, monumental public sculptures, architectural wall murals, and environmental horticulture landscaping.",
    fullText:
      "The Signage Group leads transformative urban beautification and public art initiatives across India, partnering with Smart City municipal corporations, transit authorities, state tourism boards, and progressive corporate campuses. We bridge the world of visionary street art, fine art murals, monumental public sculptures, and lush environmental horticulture with precision structural engineering and anti-vandalism durability.\n\nFrom vibrant metro viaduct murals and city entrance flyovers to iconic civic roundabouts and living green walls, our dedicated public art division delivers turnkey conceptualization, 3D visualization, civic permissions, heavy structural rigging, and certified lifecycle maintenance.",
    additionalText:
      "Every installation is engineered for public resilience: utilizing anti-UV aerosol coatings, sacrificial anti-graffiti sealants, structural wind-load anchorages for heavy metal sculptures, and automated sensor-driven drip fertigation systems for living horticulture installations.",
    image:
      "https://images.unsplash.com/photo-1561055657-b9e0bf0fa360?auto=format&fit=crop&w=1200&q=80",
    badge: "Public Art & Urban Aesthetics",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?auto=format&fit=crop&w=800&q=80",
        caption: "Graffiti Street Art & Urban Expression Murals",
      },
      {
        url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
        caption: "Architectural Wall Murals & Cultural Narratives",
      },
      {
        url: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
        caption: "Monumental Public Sculptures & Metal Fabrications",
      },
      {
        url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
        caption: "Environmental Horticulture & Living Green Facades",
      },
    ],
    subcategories: [
      {
        title: "Graffiti Street Art",
        description:
          "High-impact urban street art, aerosol street art masterpieces, branded youth culture walls, and large-scale public canvas curation.",
        tag: "Street Art",
      },
      {
        title: "Murals",
        description:
          "Large-scale hand-painted and digital hybrid wall murals for civic flyovers, metro corridors, commercial facades, and public squares.",
        tag: "Murals",
      },
      {
        title: "Sculptures",
        description:
          "Monumental metal, corten steel, stainless steel, kinetic, and fiberglass public sculptures with certified structural wind anchorage.",
        tag: "Sculptures",
      },
      {
        title: "Horticulture",
        description:
          "Living vertical green walls, native botanical installations, bio-retention urban landscaping, and automated drip-irrigated public planters.",
        tag: "Horticulture",
      },
      {
        title: "Civic Urban Beautification",
        description:
          "Complete city entryway, roundabout, and civic promenade makeover with integrated night lighting and artistic benches.",
        tag: "Civic",
      },
      {
        title: "Smart City Art Landmarks",
        description:
          "Interactive illumination art, solar-assisted kinetic sculptures, and tourist selfie landmarks for smart municipalities.",
        tag: "Smart City",
      },
    ],
    clientsAndEvents: [
      "Smart Cities Mission & Municipal Corporations",
      "Delhi Metro Rail Corporation (DMRC) Art Corridors",
      "New Delhi Municipal Council (NDMC) Urban Beautification",
      "National Highway Authority of India (NHAI) Flyovers",
      "Corporate Tech Parks & Real Estate Developers",
      "Tourism Departments & Cultural Heritage Trusts",
    ],
    specifications: [
      { label: "Art Mediums", value: "Anti-UV aerosol acrylics, silicate mineral paints, corten steel, 316 stainless steel, living flora" },
      { label: "Surface Protection", value: "Anti-graffiti hydrophobic sacrificial clear coats & high-gloss UV shielding" },
      { label: "Structural Engineering", value: "Civil anchor foundations, wind shear load calculation, seismic vibration damping" },
      { label: "Horticulture Systems", value: "Automated sensor-driven drip fertigation, geotextile root barriers, native flora selection" },
    ],
    keyStats: [
      { label: "Public Murals", value: "250,000+ Sq.Ft" },
      { label: "Civic Sculptures", value: "85+ Landmarks" },
      { label: "Smart City Projects", value: "18 Cities" },
      { label: "Weather Guarantee", value: "10-Year Coating" },
    ],
  },
];
