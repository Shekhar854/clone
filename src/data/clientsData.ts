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
    title: "Automotive & mobility",
    description:
      "Showroom pylons, dealership fascia standardization, service bay wayfinding, and commercial vehicle fleet graphics.",
    brands: [
      {
        id: "maruti-suzuki",
        name: "Maruti Suzuki",
        src: "/clients/maruti-suzuki.jpeg",
        sector: "Automotive & mobility",
        scope: "Pan-India dealership signage, slat walls & showroom pylons",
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
];

export const allClientLogos: ClientBrand[] = clientSectors.flatMap(
  (sector) => sector.brands
);
