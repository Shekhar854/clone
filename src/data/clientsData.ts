export interface ClientBrand {
  id: string;
  name: string;
  src: string;
  sector: string;
  scope: string;
}

export interface ClientSector {
  id: string;
  title: string;
  description: string;
  brands: ClientBrand[];
}

export const clientSectors: ClientSector[] = [
  {
    id: "public-sector-power",
    title: "Public sector & power infrastructure",
    description:
      "Safety-compliant industrial wayfinding, corporate monoliths, and high-durability utility signage across national grids and PSUs.",
    brands: [
      {
        id: "bhel",
        name: "BHEL",
        src: "/clients/bhel.jpeg",
        sector: "Public sector & power infrastructure",
        scope: "Industrial plant signage & corporate campus branding",
      },
      {
        id: "tata-power-ddl",
        name: "Tata Power-DDL",
        src: "/clients/tata-power-ddl.jpeg",
        sector: "Public sector & power infrastructure",
        scope: "Utility safety signage, substation IDs & fleet branding",
      },
      {
        id: "bharat-petroleum",
        name: "Bharat Petroleum",
        src: "/clients/bharat-petroleum.jpg",
        sector: "Public sector & power infrastructure",
        scope: "Fuel station canopy fascias, totems & OOH signage",
      },
    ],
  },
  {
    id: "food-beverage-qsr",
    title: "Food, beverage & QSR",
    description:
      "Illuminated fascia signs, drive-thru totems, interior menu boards, and pan-India retail store rollouts for leading QSR and café chains.",
    brands: [
      {
        id: "starbucks",
        name: "Starbucks",
        src: "/clients/starbucks.jpeg",
        sector: "Food, beverage & QSR",
        scope: "Architectural store facades, halo-lit signage & interiors",
      },
      {
        id: "burger-king",
        name: "Burger King",
        src: "/clients/burger-king.jpeg",
        sector: "Food, beverage & QSR",
        scope: "High-impact QSR pylons, fascia LED signs & POS displays",
      },
      {
        id: "sapphire-foods",
        name: "Sapphire Foods",
        src: "/clients/sapphire-foods.jpeg",
        sector: "Food, beverage & QSR",
        scope: "Multi-brand QSR store branding & turnkey nationwide rollouts",
      },
      {
        id: "mb-chicken",
        name: "MB Chicken",
        src: "/clients/mb-chicken.jpeg",
        sector: "Food, beverage & QSR",
        scope: "Storefront illuminated signage & dining graphics",
      },
    ],
  },
  {
    id: "automotive-mobility",
    title: "Automotive & aviation",
    description:
      "Showroom pylons, dealership fascia standardization, service bay wayfinding, and commercial vehicle & aviation graphics.",
    brands: [
      {
        id: "maruti-suzuki",
        name: "Maruti Suzuki",
        src: "/clients/maruti-suzuki.jpeg",
        sector: "Automotive & aviation",
        scope: "Pan-India dealership signage, slat walls & showroom pylons",
      },
      {
        id: "hero-honda",
        name: "Hero Honda",
        src: "/clients/hero-honda.jpg",
        sector: "Automotive & aviation",
        scope: "Showroom branding, FIH World Cup & ICC Cricket signage",
      },
      {
        id: "virgin-atlantic",
        name: "Virgin Atlantic",
        src: "/clients/virgin-atlantic.png",
        sector: "Automotive & aviation",
        scope: "Aviation branding, airport lounges & high-impact OOH",
      },
    ],
  },
  {
    id: "banking-finance",
    title: "Banking, insurance & finance",
    description:
      "Illuminated branch fascias, ATM surrounds, corporate headquarters signage, and institutional BFSI rollouts.",
    brands: [
      {
        id: "citi",
        name: "Citibank",
        src: "/clients/citi.jpg",
        sector: "Banking, insurance & finance",
        scope: "Corporate branch fascias & ATM surround signage",
      },
      {
        id: "icici-bank",
        name: "ICICI Bank",
        src: "/clients/icici-bank.jpg",
        sector: "Banking, insurance & finance",
        scope: "Pan-India branch illumination & interior wayfinding",
      },
      {
        id: "canara-bank",
        name: "Canara Bank",
        src: "/clients/canara-bank.jpg",
        sector: "Banking, insurance & finance",
        scope: "Bilingual branch signage & corporate identity boards",
      },
      {
        id: "central-bank",
        name: "Central Bank of India",
        src: "/clients/central-bank.png",
        sector: "Banking, insurance & finance",
        scope: "National branch rollouts & institutional fascias",
      },
      {
        id: "aviva",
        name: "Aviva",
        src: "/clients/aviva.jpg",
        sector: "Banking, insurance & finance",
        scope: "Corporate office branding & retail branch signage",
      },
    ],
  },
  {
    id: "telecom-electronics-fmcg",
    title: "Telecom, electronics & FMCG",
    description:
      "High-volume retail POS displays, showroom shop-in-shops, promotional events, and pan-India OOH brand rollouts.",
    brands: [
      {
        id: "vodafone",
        name: "Vodafone",
        src: "/clients/vodafone.jpg",
        sector: "Telecom, electronics & FMCG",
        scope: "3M OOH campaigns, retail store rollouts & illuminated signage",
      },
      {
        id: "samsung",
        name: "Samsung",
        src: "/clients/samsung.jpg",
        sector: "Telecom, electronics & FMCG",
        scope: "Consumer electronics retail displays & tournament branding",
      },
      {
        id: "sony-ericsson",
        name: "Sony Ericsson",
        src: "/clients/sony-ericsson.jpg",
        sector: "Telecom, electronics & FMCG",
        scope: "Retail POS kiosks & shop-in-shop mobile displays",
      },
      {
        id: "nestle",
        name: "Nestlé India",
        src: "/clients/nestle.jpg",
        sector: "Telecom, electronics & FMCG",
        scope: "Promotional events, Maggi Minithon & retail display branding",
      },
    ],
  },
  {
    id: "healthcare-diagnostics",
    title: "Healthcare & diagnostics",
    description:
      "Cleanroom-grade clinic branding, backlit medical center fascias, and nationwide diagnostic lab wayfinding systems.",
    brands: [
      {
        id: "dr-lal-pathlabs",
        name: "Dr Lal PathLabs",
        src: "/clients/dr-lal-pathlabs.jpeg",
        sector: "Healthcare & diagnostics",
        scope: "Diagnostic center exterior signage & patient wayfinding",
      },
    ],
  },
  {
    id: "sports-mega-events",
    title: "Sports & mega-events",
    description:
      "Official tournament look & feel, stadium perimeter boards, broadcast portals, and event branding across international championships.",
    brands: [
      {
        id: "cwg-2010",
        name: "Delhi 2010 CWG",
        src: "/clients/cwg-2010.jpg",
        sector: "Sports & mega-events",
        scope: "XIX Commonwealth Games multi-venue look & feel",
      },
      {
        id: "hero-honda-fih",
        name: "FIH Hockey World Cup",
        src: "/clients/hero-honda-fih.jpg",
        sector: "Sports & mega-events",
        scope: "Hero Honda FIH World Cup stadium & perimeter branding",
      },
      {
        id: "airtel-clt20",
        name: "Champions League T20",
        src: "/clients/airtel-clt20.jpg",
        sector: "Sports & mega-events",
        scope: "Airtel Champions League T20 venue branding",
      },
      {
        id: "indianoil-cup",
        name: "IndianOil Cup",
        src: "/clients/indianoil-cup.jpg",
        sector: "Sports & mega-events",
        scope: "International cricket tournament signage",
      },
      {
        id: "avantha-masters",
        name: "Avantha Masters",
        src: "/clients/avantha-masters.jpg",
        sector: "Sports & mega-events",
        scope: "European & Asian Tour golf tournament branding",
      },
      {
        id: "johnnie-walker-classic",
        name: "Johnnie Walker Classic",
        src: "/clients/johnnie-walker-classic.jpg",
        sector: "Sports & mega-events",
        scope: "Championship golf course leaderboards & tee branding",
      },
      {
        id: "kick-off-goa",
        name: "Kick-Off Goa",
        src: "/clients/kick-off-goa.jpg",
        sector: "Sports & mega-events",
        scope: "Airtel & IMG football showcase venue dressing",
      },
      {
        id: "special-olympics",
        name: "Special Olympics",
        src: "/clients/special-olympics.jpg",
        sector: "Sports & mega-events",
        scope: "Institutional sporting event signage & wayfinding",
      },
      {
        id: "himalayan-challenge",
        name: "Himalayan Challenge",
        src: "/clients/himalayan-challenge.jpg",
        sector: "Sports & mega-events",
        scope: "Mountain Dew adventure motorsport branding",
      },
    ],
  },
];

export const allClientLogos: ClientBrand[] = clientSectors.flatMap(
  (sector) => sector.brands
);
