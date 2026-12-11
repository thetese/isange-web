export type CategorySlug =
  | "building-materials"
  | "power-hand-tools"
  | "plumbing-sanitary"
  | "electrical-lighting"
  | "paints-finishes"
  | "steel-fasteners";

export interface Category {
  slug: CategorySlug;
  title: string;
  shortLabel: string;
  tradeNames: {
    fr: string;
    rw: string;
  };
  description: string;
  highlights: string[];
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export type StockStatus = "In Stock" | "Low Stock" | "Bulk Order";

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  category: CategorySlug;
  priceRwf: number;
  unit: string;
  bulkMinQty: number;
  bulkDiscountPercent: number;
  stockStatus: StockStatus;
  featured: boolean;
  image: string;
  shortDescription: string;
  specs: ProductSpec[];
}

export const CATEGORIES: Category[] = [
  {
    slug: "building-materials",
    title: "Building Materials",
    shortLabel: "Building",
    tradeNames: {
      fr: "Ciment, fer à béton & étanchéité",
      rw: "Sima, ferabeto n'ibikoresho by'ubwubatsi",
    },
    description:
      "RSB-certified Rwanda & regional cements — Sima ya 22.5 (guhoma/crépissage), 32.5 (kubaka), 42.5 (béton/dalle) & Whiting (CIMERWA, Prime, Anjia, Twiga, Hima, Simba), deformed rebar, and Sika waterproofing.",
    highlights: ["CIMERWA, Prime, Anjia, Twiga, Hima, Simba", "Sima 22.5 · 32.5 · 42.5 & Whiting", "Ferabeto & Sika"],
    image: "/images/yard-rebar-mesh.webp",
  },
  {
    slug: "power-hand-tools",
    title: "Power & Hand Tools",
    shortLabel: "Tools",
    tradeNames: {
      fr: "Outillage électrique & à main",
      rw: "Ibikoresho by'amashanyarazi n'iby'intoki",
    },
    description:
      "Jobsite-tested rotary hammers, angle grinders, laser levels, and precision hand tools built for contractors and fabricators.",
    highlights: ["Brushless Cordless", "Angle Grinders", "Laser & Hand Tools"],
    image: "/images/cat-tools.jpg",
  },
  {
    slug: "plumbing-sanitary",
    title: "Plumbing & Sanitary",
    shortLabel: "Plumbing",
    tradeNames: {
      fr: "Plomberie & sanitaires",
      rw: "Amatiyo n'ibikoresho by'amazi",
    },
    description:
      "PN20 PPR pressure piping, brass isolation valves, drainage PVC, and modern sanitary fixtures for residential and commercial builds.",
    highlights: ["PN20 PPR Pipes", "Brass Gate Valves", "Chrome Mixers"],
    image: "/images/cat-plumbing.jpg",
  },
  {
    slug: "electrical-lighting",
    title: "Electrical & Lighting",
    shortLabel: "Electrical",
    tradeNames: {
      fr: "Électricité & éclairage",
      rw: "Insinga z'amashanyarazi n'amatara",
    },
    description:
      "Pure copper twin-and-earth cables, armored mains feeders, MCB distribution boards, and high-lumen industrial LED floodlights.",
    highlights: ["Copper Cables", "DIN Distribution Boards", "IP66 Floodlights"],
    image: "/images/cat-electrical.jpg",
  },
  {
    slug: "paints-finishes",
    title: "Paints & Finishes",
    shortLabel: "Paints",
    tradeNames: {
      fr: "Peintures & finitions",
      rw: "Amarangi n'ibikoresho byo gusiga",
    },
    description:
      "Weather-resistant exterior emulsions, washable interior silks, anti-rust metal primers, polyurethane varnishes, and pro rollers.",
    highlights: ["Weatherguard Exterior", "Red Oxide Primer", "Varnish & Rollers"],
    image: "/images/prod-paint-roller.jpg",
  },
  {
    slug: "steel-fasteners",
    title: "Steel, Roofing & Fasteners",
    shortLabel: "Steel & Bolts",
    tradeNames: {
      fr: "Acier, tôles de toiture & fixations",
      rw: "Ibyuma, amabati n'imisumari",
    },
    description:
      "Galvanized box-profile roofing sheets, square hollow sections, expansion anchor bolts, and certified PPE safety gear.",
    highlights: ["28-Gauge Roofing", "SHS Steel Tubes", "Anchors & PPE"],
    image: "/images/yard-steel-beams.webp",
  },
];

export const PRODUCTS: Product[] = [
  // Building Materials (16)
  {
    id: "prod-bm-01",
    slug: "cimerwa-portland-cement-32-5r-50kg",
    sku: "ISG-BM-101",
    name: "CIMERWA SURECEM 32.5N Cement — Sima ya 32.5 (50kg)",
    brand: "CIMERWA",
    category: "building-materials",
    priceRwf: 11800,
    unit: "50kg bag",
    bulkMinQty: 50,
    bulkDiscountPercent: 5,
    stockStatus: "In Stock",
    featured: true,
    image: "/images/cement-cimerwa-surecem.webp",
    shortDescription:
      "Rwanda's everyday general-purpose cement (Sima ya 32.5 / Ciment 32.5) from CIMERWA Bugarama — ideal for kubaka (masonry), blocs-ciment, chape, floor slabs, and plastering.",
    specs: [
      { label: "Strength Class", value: "CEM II/B-P 32.5N" },
      { label: "Local Trade Terms", value: "Sima 32.5 · Ciment 32.5 · Kubaka & Chape" },
      { label: "Bag Weight", value: "50 kg (Umufuka)" },
      { label: "Origin", value: "Bugarama Plant, Rusizi (Rwanda)" },
      { label: "Standard", value: "RS EAS 18-1" },
      { label: "Recommended Use", value: "Kubaka, Blocs-ciment, Chape, Floor Slabs & Plaster" },
    ],
  },
  {
    id: "prod-bm-05",
    slug: "cimerwa-surebuild-42-5n-50kg",
    sku: "ISG-BM-105",
    name: "CIMERWA SUREBUILD 42.5N Cement — Sima ya Béton / Dalle (50kg)",
    brand: "CIMERWA",
    category: "building-materials",
    priceRwf: 13400,
    unit: "50kg bag",
    bulkMinQty: 50,
    bulkDiscountPercent: 6,
    stockStatus: "In Stock",
    featured: true,
    image: "/images/cement-cimerwa-surebuild.webp",
    shortDescription:
      "CIMERWA's high-strength 42.5N structural cement (Sima ya 42.5 / Ciment Béton) engineered for dalle (suspended slabs), poteaux (columns), poutres (beams), and heavy foundations.",
    specs: [
      { label: "Strength Class", value: "CEM II/A-P 42.5N" },
      { label: "Local Trade Terms", value: "Sima 42.5 · Ciment Béton · Dalle, Poteaux & Fondation" },
      { label: "Bag Weight", value: "50 kg (Umufuka)" },
      { label: "28-Day Compressive", value: "≥ 42.5 MPa" },
      { label: "Origin", value: "Bugarama Plant, Rusizi (Rwanda)" },
      { label: "Standard", value: "RS EAS 18-1" },
      { label: "Recommended Use", value: "Dalle (Slabs), Poteaux, Poutres, Fondation & Precast" },
    ],
  },
  {
    id: "prod-bm-06",
    slug: "cimerwa-surewall-22-5x-50kg",
    sku: "ISG-BM-106",
    name: "CIMERWA SUREWALL 22.5X Cement — Sima yo Guhoma / Crépissage (50kg)",
    brand: "CIMERWA",
    category: "building-materials",
    priceRwf: 10900,
    unit: "50kg bag",
    bulkMinQty: 50,
    bulkDiscountPercent: 5,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/cement-cimerwa-surewall.jpg",
    shortDescription:
      "Dedicated masonry and plastering cement (Sima ya 22.5 / Ciment à maçonner) with high workability for smooth guhoma (plastering), crépissage, and brick/block mortar.",
    specs: [
      { label: "Strength Class", value: "MC 22.5X (Masonry Cement)" },
      { label: "Local Trade Terms", value: "Sima 22.5 · Ciment à Maçonner · Guhoma & Crépissage" },
      { label: "Bag Weight", value: "50 kg (Umufuka)" },
      { label: "Origin", value: "Bugarama Plant, Rusizi (Rwanda)" },
      { label: "Standard", value: "RS EAS 18-1 / EN 413-1" },
      { label: "Recommended Use", value: "Guhoma (Plastering), Crépissage, Bricklaying & Mortar" },
    ],
  },
  {
    id: "prod-bm-07",
    slug: "prime-rutare-32-5n-50kg",
    sku: "ISG-BM-107",
    name: "Prime Rutare 32.5N Cement — Sima ya Prime 32.5 (50kg)",
    brand: "Prime Cement",
    category: "building-materials",
    priceRwf: 11600,
    unit: "50kg bag",
    bulkMinQty: 50,
    bulkDiscountPercent: 5,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/cement-prime-rutare-32.webp",
    shortDescription:
      "Locally milled Musanze composite cement (Sima ya Prime 32.5) offering smooth workability for everyday kubaka, masonry mortar, blocs-ciment, and residential concrete.",
    specs: [
      { label: "Strength Class", value: "CEM II/B-M 32.5N" },
      { label: "Local Trade Terms", value: "Sima ya Prime 32.5 · Ciment 32.5 · Kubaka & Chape" },
      { label: "Bag Weight", value: "50 kg (Umufuka)" },
      { label: "Origin", value: "Musanze Industrial Zone, Rwanda" },
      { label: "Standard", value: "RS EAS 18-1" },
      { label: "Recommended Use", value: "Kubaka, Mortar, Blocs-ciment, Chape & Slabs" },
    ],
  },
  {
    id: "prod-bm-02",
    slug: "high-strength-structural-cement-42-5n-50kg",
    sku: "ISG-BM-102",
    name: "Prime Ramba 42.5N Cement — Sima ya Béton / Dalle (50kg)",
    brand: "Prime Cement",
    category: "building-materials",
    priceRwf: 13200,
    unit: "50kg bag",
    bulkMinQty: 40,
    bulkDiscountPercent: 6,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/cement-prime-ramba-42.jpg",
    shortDescription:
      "High-grade Musanze structural cement (Sima ya Prime 42.5 / Ciment Béton) built for multi-story poteaux (columns), poutres, dalle slabs, pavers, and commercial foundations.",
    specs: [
      { label: "Strength Class", value: "CEM II/A-M 42.5N" },
      { label: "Local Trade Terms", value: "Sima ya Prime 42.5 · Ciment Béton · Dalle & Poteaux" },
      { label: "Bag Weight", value: "50 kg (Umufuka)" },
      { label: "28-Day Compressive", value: "≥ 42.5 MPa" },
      { label: "Origin", value: "Musanze Industrial Zone, Rwanda" },
      { label: "Standard", value: "RS EAS 18-1" },
      { label: "Recommended Use", value: "Dalle, Poteaux, Poutres, Heavy Foundations & Pavés" },
    ],
  },
  {
    id: "prod-bm-08",
    slug: "anjia-cem-ii-32-5n-50kg",
    sku: "ISG-BM-108",
    name: "Anjia 32.5N Composite Cement — Sima ya Anjia 32.5 (50kg)",
    brand: "Anjia Cement",
    category: "building-materials",
    priceRwf: 11500,
    unit: "50kg bag",
    bulkMinQty: 50,
    bulkDiscountPercent: 6,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/cement-anjia-32.webp",
    shortDescription:
      "Versatile Muhanga composite cement (Sima ya Anjia 32.5) widely used for kubaka, concrete block-making (blocs-ciment), chape/screeding, and residential slabs.",
    specs: [
      { label: "Strength Class", value: "CEM II/B-M 32.5N" },
      { label: "Local Trade Terms", value: "Sima ya Anjia 32.5 · Ciment 32.5 · Kubaka & Blocs" },
      { label: "Bag Weight", value: "50 kg (Umufuka)" },
      { label: "Origin", value: "Muhanga Industrial Park, Rwanda" },
      { label: "Standard", value: "RS EAS 18-1" },
      { label: "Recommended Use", value: "Kubaka, Blocs-ciment, Chape & Residential Slabs" },
    ],
  },
  {
    id: "prod-bm-09",
    slug: "anjia-cem-ii-42-5n-50kg",
    sku: "ISG-BM-109",
    name: "Anjia 42.5N Structural Cement — Sima ya Béton / Dalle (50kg)",
    brand: "Anjia Cement",
    category: "building-materials",
    priceRwf: 13000,
    unit: "50kg bag",
    bulkMinQty: 50,
    bulkDiscountPercent: 6,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/cement-anjia-42.webp",
    shortDescription:
      "High-performance 42.5N Muhanga cement (Sima ya Anjia 42.5 / Ciment Béton) for reinforced concrete dalle, columns, commercial builds, water tanks, and civil works.",
    specs: [
      { label: "Strength Class", value: "CEM II/A-M 42.5N" },
      { label: "Local Trade Terms", value: "Sima ya Anjia 42.5 · Ciment Béton · Dalle & Fondation" },
      { label: "Bag Weight", value: "50 kg (Umufuka)" },
      { label: "28-Day Compressive", value: "≥ 42.5 MPa" },
      { label: "Origin", value: "Muhanga Industrial Park, Rwanda" },
      { label: "Standard", value: "RS EAS 18-1" },
      { label: "Recommended Use", value: "Dalle, Poteaux, Commercial Builds & Reservoirs" },
    ],
  },
  {
    id: "prod-bm-10",
    slug: "hima-multipurpose-32-5n-50kg",
    sku: "ISG-BM-110",
    name: "Hima Multipurpose 32.5N Cement — Sima ya Hima 32.5 (50kg)",
    brand: "Hima Cement",
    category: "building-materials",
    priceRwf: 12000,
    unit: "50kg bag",
    bulkMinQty: 50,
    bulkDiscountPercent: 5,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/cement-hima-multipurpose-32.webp",
    shortDescription:
      "Trusted East African multipurpose cement (Sima ya Hima 32.5) balancing smooth workability and steady strength gain for everyday kubaka, chape, and general concrete.",
    specs: [
      { label: "Strength Class", value: "CEM IV/B 32.5N" },
      { label: "Local Trade Terms", value: "Sima ya Hima 32.5 · Ciment 32.5 · Kubaka" },
      { label: "Bag Weight", value: "50 kg (Umufuka)" },
      { label: "Origin", value: "East Africa (Regional Import)" },
      { label: "Standard", value: "EAS 18-1" },
      { label: "Recommended Use", value: "Domestic Concrete, Kubaka, Chape & General Works" },
    ],
  },
  {
    id: "prod-bm-11",
    slug: "hima-fundi-22-5x-50kg",
    sku: "ISG-BM-111",
    name: "Hima Fundi 22.5X Cement — Sima yo Guhoma / Crépissage (50kg)",
    brand: "Hima Cement",
    category: "building-materials",
    priceRwf: 11100,
    unit: "50kg bag",
    bulkMinQty: 50,
    bulkDiscountPercent: 5,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/cement-hima-fundi-22.webp",
    shortDescription:
      "Dedicated masonry and plastering cement (Sima ya Fundi 22.5) designed for easy troweling, minimal rebound waste, and smooth guhoma / crépissage wall finishes.",
    specs: [
      { label: "Strength Class", value: "MC 22.5X (Masonry Cement)" },
      { label: "Local Trade Terms", value: "Hima Fundi 22.5 · Sima yo Guhoma · Crépissage" },
      { label: "Bag Weight", value: "50 kg (Umufuka)" },
      { label: "Origin", value: "East Africa (Regional Import)" },
      { label: "Standard", value: "EAS 18-1 / EN 413-1" },
      { label: "Recommended Use", value: "Guhoma (Plastering), Crépissage, Bricklaying & Screed" },
    ],
  },
  {
    id: "prod-bm-12",
    slug: "simba-cement-32-5r-50kg",
    sku: "ISG-BM-112",
    name: "Simba 32.5R Rapid Cement — Sima ya Simba 32.5R (50kg)",
    brand: "Simba Cement",
    category: "building-materials",
    priceRwf: 11900,
    unit: "50kg bag",
    bulkMinQty: 50,
    bulkDiscountPercent: 5,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/cement-simba-32.webp",
    shortDescription:
      "Rapid early-strength 32.5R cement (Sima ya Simba) preferred by Kigali contractors for quick formwork turnaround, blocs-ciment yards, and fast site schedules.",
    specs: [
      { label: "Strength Class", value: "CEM IV/B 32.5R" },
      { label: "Local Trade Terms", value: "Sima ya Simba 32.5R · Ciment Rapide · Blocs & Béton" },
      { label: "Bag Weight", value: "50 kg (Umufuka)" },
      { label: "Early Strength", value: "Rapid-Setting (32.5R)" },
      { label: "Standard", value: "EAS 18-1" },
      { label: "Recommended Use", value: "Blocs-ciment, Quick Formwork, Kubaka & Concrete" },
    ],
  },
  {
    id: "prod-bm-22",
    slug: "twiga-cement-plus-32-5n-50kg",
    sku: "ISG-BM-122",
    name: "Twiga Cement PLUS+ 32.5R — Sima ya Twiga (50kg)",
    brand: "Twiga Cement",
    category: "building-materials",
    priceRwf: 0,
    unit: "50kg bag",
    bulkMinQty: 50,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/cement-twiga-plus.webp",
    shortDescription:
      "Heidelberg Materials Twiga Cement PLUS+ Portland Limestone Cement (CEM II/B-L 32.5R · Sima ya Twiga) — rapid early-strength cement for kubaka, blocs-ciment, chape, slabs, and plastering.",
    specs: [
      { label: "Strength Class", value: "CEM II/B-L 32.5R (Portland Limestone)" },
      { label: "Local Trade Terms", value: "Sima ya Twiga · Twiga PLUS+ 32.5R · Ciment 32.5" },
      { label: "Manufacturer", value: "Heidelberg Materials Group (Twiga Cement)" },
      { label: "Bag Weight", value: "50 kg net (Umufuka)" },
      { label: "Recommended Use", value: "Kubaka, Chape, Slabs, Blocs-ciment & Plastering" },
    ],
  },
  {
    id: "prod-bm-03",
    slug: "deformed-steel-rebar-y12-12m",
    sku: "ISG-BM-103",
    name: "Deformed High-Tensile Steel Rebar Y12 (12m)",
    brand: "SteelRwa",
    category: "building-materials",
    priceRwf: 14500,
    unit: "12m bar",
    bulkMinQty: 30,
    bulkDiscountPercent: 7,
    stockStatus: "In Stock",
    featured: true,
    image: "/images/prod-rebar-y12.webp",
    shortDescription:
      "Ribbed B500B reinforcing steel bar providing superior concrete bond strength for structural beams and ring beams.",
    specs: [
      { label: "Diameter", value: "12 mm (Y12)" },
      { label: "Length", value: "12 meters" },
      { label: "Yield Strength", value: "500 MPa (BS 4449)" },
      { label: "Bar Weight", value: "~10.66 kg" },
    ],
  },
  {
    id: "prod-bm-04",
    slug: "sika-waterproof-bitumen-membrane-10m",
    sku: "ISG-BM-104",
    name: "Torch-On Waterproofing Bitumen Membrane (4mm)",
    brand: "Sika",
    category: "building-materials",
    priceRwf: 78000,
    unit: "10m² roll",
    bulkMinQty: 10,
    bulkDiscountPercent: 8,
    stockStatus: "Bulk Order",
    featured: false,
    image: "/images/prod-bitumen-membrane.jpg",
    shortDescription:
      "APP-modified SBS bituminous waterproofing roll for flat concrete roofs, terraces, and basement retaining walls.",
    specs: [
      { label: "Thickness", value: "4.0 mm" },
      { label: "Roll Coverage", value: "1 m × 10 m (10 m²)" },
      { label: "Reinforcement", value: "Non-woven polyester" },
      { label: "Application", value: "Torch-on roofing & foundations" },
    ],
  },

  // --- Added from shop photos. TODO: confirm brand, unit, stock and specs, and enter priceRwf.
  // priceRwf: 0 means "price not entered yet": the site already shows "Price on request",
  // but quote totals exclude these lines until a real price is set. ---
  {
    id: "prod-bm-13",
    slug: "jk-white-cement",
    sku: "ISG-BM-113",
    name: "JK White Cement — Whiting / Sima y'Umweru",
    brand: "JK White",
    category: "building-materials",
    priceRwf: 0,
    unit: "bag",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-jk-white-cement.webp",
    shortDescription:
      "White Portland cement (Whiting / Ciment Blanc / Sima y'Umweru) for wall skim finishes, tile joints (carrelage), terrazzo, and architectural precast.",
    specs: [
      { label: "Type", value: "White Portland Cement" },
      { label: "Local Trade Terms", value: "Whiting · Sima y'Umweru · Ciment Blanc" },
      { label: "Packaging", value: "Bagged" },
      { label: "Recommended Use", value: "Wall finishes, joints de carreaux, terrazzo & precast" },
    ],
  },
  {
    id: "prod-bm-14",
    slug: "vogel-kop-gypsum-joint-compound",
    sku: "ISG-BM-114",
    name: "Vogel Kop Gypsum Board Joint Compound",
    brand: "Vogel Kop",
    category: "building-materials",
    priceRwf: 0,
    unit: "bucket",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-vogel-kop-joint-compound.webp",
    shortDescription:
      "Joint compound for taping and finishing gypsum board seams and screw heads.",
    specs: [
      { label: "Product Type", value: "Gypsum board joint compound" },
      { label: "Packaging", value: "Bucket" },
      { label: "Recommended Use", value: "Seam taping & skim finishing" },
    ],
  },
  {
    id: "prod-bm-15",
    slug: "film-faced-shuttering-plywood",
    sku: "ISG-BM-115",
    name: "Black Film-Faced Shuttering Plywood (Tiplex)",
    brand: "Guohau",
    category: "building-materials",
    priceRwf: 0,
    unit: "sheet",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-film-faced-plywood.webp",
    shortDescription:
      "Film-faced plywood for concrete formwork. The smooth black film gives a clean concrete finish and allows repeated reuse.",
    specs: [
      { label: "Face", value: "Black phenolic film" },
      { label: "Recommended Use", value: "Slab, beam & column formwork" },
    ],
  },
  {
    id: "prod-bm-16",
    slug: "gypsum-plasterboard-ceiling-partition",
    sku: "ISG-BM-116",
    name: "Knauf Gypsum Plasterboard (Ceiling & Partition)",
    brand: "Knauf",
    category: "building-materials",
    priceRwf: 0,
    unit: "board",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-gypsum-plasterboard.webp",
    shortDescription:
      "EN 520 paper-faced Knauf gypsum boards for suspended ceilings and drywall partitions, finished with joint compound.",
    specs: [
      { label: "Core", value: "Gypsum (EN 520)" },
      { label: "Recommended Use", value: "Suspended ceilings & drywall partitions" },
    ],
  },
  {
    id: "prod-bm-17",
    slug: "mdf-waterproof-melamine-boards",
    sku: "ISG-BM-117",
    name: "MDF & Waterproof Melamine Boards (Assorted Finishes)",
    brand: "Assorted",
    category: "building-materials",
    priceRwf: 0,
    unit: "sheet",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-mdf-waterproof-boards.webp",
    shortDescription:
      "Plain and wood-grain melamine-faced MDF boards, including moisture-resistant grades for cabinetry, wardrobes and interior joinery.",
    specs: [
      { label: "Grades", value: "Standard & Moisture-Resistant (Waterproof)" },
      { label: "Finishes", value: "Assorted wood-grain & matte laminates" },
      { label: "Recommended Use", value: "Kitchens, wardrobes, counters & partitions" },
    ],
  },
  {
    id: "prod-bm-18",
    slug: "polythene-sheeting-damp-proof-membrane-ishashi",
    sku: "ISG-BM-118",
    name: "Polythene Sheeting / Damp-Proof Membrane Roll (Ishashi)",
    brand: "Assorted",
    category: "building-materials",
    priceRwf: 0,
    unit: "roll",
    bulkMinQty: 5,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-polythene-sheeting-ishashi.webp",
    shortDescription:
      "Heavy-duty polythene construction sheeting (ishashi) in full yard rolls for under-slab damp-proof membranes, curing cover and material protection.",
    specs: [
      { label: "Form", value: "Full construction roll" },
      { label: "Local Trade Name", value: "Ishashi" },
      { label: "Recommended Use", value: "Under-slab DPM, concrete curing & weather cover" },
    ],
  },
  {
    id: "prod-bm-19",
    slug: "weatherproofing-silicone-sealant-sausage-600ml",
    sku: "ISG-BM-119",
    name: "Weatherproofing Silicone Sealant Sausage (600ml)",
    brand: "Assorted",
    category: "building-materials",
    priceRwf: 0,
    unit: "600ml sausage",
    bulkMinQty: 20,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-silicone-sealant.webp",
    shortDescription:
      "Neutral-cure weatherproofing silicone sealant in 600ml foil sausages for aluminium window frames, curtain walls, glazing and expansion joints.",
    specs: [
      { label: "Pack Format", value: "600 ml Foil Sausage" },
      { label: "Type", value: "Weatherproofing Silicone Sealant" },
      { label: "Recommended Use", value: "Windows, doors, glazing & façade joints" },
    ],
  },
  {
    id: "prod-bm-20",
    slug: "sika-hydrofuge-hw-waterproofing-additive",
    sku: "ISG-BM-120",
    name: "Sika Hydrofuge HW Concrete & Mortar Waterproofing Additive",
    brand: "Sika",
    category: "building-materials",
    priceRwf: 0,
    unit: "jerrycan",
    bulkMinQty: 5,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/yard-sika-hydrofuge.webp",
    shortDescription:
      "Liquid waterproofing admixture for concrete, screeds and renders — reduces capillary water absorption in foundations, tanks, roofs and wet walls.",
    specs: [
      { label: "Brand / Line", value: "Sika Hydrofuge HW" },
      { label: "Form", value: "Liquid admixture (jerrycan)" },
      { label: "Recommended Use", value: "Waterproof concrete, screeds, basins & façade renders" },
    ],
  },
  {
    id: "prod-bm-21",
    slug: "crocodile-expanded-metal-lathing-6ft-2ft",
    sku: "ISG-BM-121",
    name: "Crocodile Expanded Metal Lathing (6ft × 2ft)",
    brand: "Crocodile",
    category: "building-materials",
    priceRwf: 0,
    unit: "sheet (6ft × 2ft)",
    bulkMinQty: 20,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/yard-lathing.webp",
    shortDescription:
      "Galvanized expanded metal plastering lath sheets providing strong mechanical key for wall rendering, beams, columns and crack-resistant plastering.",
    specs: [
      { label: "Sheet Size", value: "6 ft × 2 ft" },
      { label: "Material", value: "Galvanized Expanded Steel Mesh" },
      { label: "Recommended Use", value: "Wall plastering, chases & column rendering" },
    ],
  },

  // Power & Hand Tools (7)
  {
    id: "prod-tl-01",
    slug: "bosch-18v-brushless-hammer-drill-kit",
    sku: "ISG-TL-201",
    name: "18V Brushless Cordless Hammer Drill Kit (2× 4.0Ah)",
    brand: "Bosch Pro",
    category: "power-hand-tools",
    priceRwf: 245000,
    unit: "kit",
    bulkMinQty: 4,
    bulkDiscountPercent: 8,
    stockStatus: "In Stock",
    featured: true,
    image: "/images/shop-cordless-tools-wall.webp",
    shortDescription:
      "Heavy-duty 65Nm brushless hammer drill driver with two lithium-ion batteries, fast charger, and L-BOXX carrying case.",
    specs: [
      { label: "Max Torque", value: "65 Nm (Hard)" },
      { label: "Chuck Capacity", value: "13 mm Metal Keyless" },
      { label: "Batteries Included", value: "2 × 18V 4.0Ah Li-Ion" },
      { label: "Warranty", value: "12 Months Manufacturer" },
    ],
  },
  {
    id: "prod-tl-02",
    slug: "makita-230mm-heavy-duty-angle-grinder",
    sku: "ISG-TL-202",
    name: "2200W Heavy-Duty Angle Grinder 230mm (9-Inch)",
    brand: "Makita",
    category: "power-hand-tools",
    priceRwf: 185000,
    unit: "unit",
    bulkMinQty: 5,
    bulkDiscountPercent: 6,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-power-tools-display.webp",
    shortDescription:
      "High-power 2200W grinder engineered for cutting steel sections, paving slabs, and heavy masonry on site.",
    specs: [
      { label: "Input Power", value: "2,200 W (220-240V)" },
      { label: "Disc Diameter", value: "230 mm (9 inch)" },
      { label: "No-Load Speed", value: "6,600 RPM" },
      { label: "Safety Feature", value: "Anti-restart & soft start" },
    ],
  },
  {
    id: "prod-tl-03",
    slug: "total-industrial-1200mm-magnetic-spirit-level",
    sku: "ISG-TL-203",
    name: "Industrial Box-Beam Magnetic Spirit Level 1200mm",
    brand: "Total Tools",
    category: "power-hand-tools",
    priceRwf: 34000,
    unit: "unit",
    bulkMinQty: 10,
    bulkDiscountPercent: 10,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/prod-spirit-level.jpg",
    shortDescription:
      "Reinforced die-cast aluminum level with shockproof end caps, rare-earth magnets, and 0.5mm/m precision vials.",
    specs: [
      { label: "Length", value: "1,200 mm (48 inch)" },
      { label: "Accuracy", value: "0.5 mm/m" },
      { label: "Frame Material", value: "1.8 mm Anodized Aluminum" },
      { label: "Vials", value: "3 (Horizontal, Vertical, 45°)" },
    ],
  },
  {
    id: "prod-tl-04",
    slug: "stanley-24pc-chrome-vanadium-socket-wrench-set",
    sku: "ISG-TL-204",
    name: "24-Piece 1/2\" Drive Chrome Vanadium Socket Set",
    brand: "Stanley",
    category: "power-hand-tools",
    priceRwf: 92000,
    unit: "set",
    bulkMinQty: 5,
    bulkDiscountPercent: 8,
    stockStatus: "Low Stock",
    featured: false,
    image: "/images/prod-socket-set.jpg",
    shortDescription:
      "72-tooth quick-release ratchet with metric sockets 10mm–32mm, extension bars, and universal joint in steel case.",
    specs: [
      { label: "Drive Size", value: "1/2 inch Square" },
      { label: "Socket Range", value: "10 mm – 32 mm (Metric)" },
      { label: "Steel Grade", value: "Cr-V Matte Chrome" },
      { label: "Pieces", value: "24 Pieces + Metal Case" },
    ],
  },

  // --- Added from shop photos. TODO: confirm brand, unit, stock and specs, and enter priceRwf.
  // priceRwf: 0 means "price not entered yet": the site already shows "Price on request",
  // but quote totals exclude these lines until a real price is set. ---
  {
    id: "prod-tl-05",
    slug: "heavy-duty-steel-wheelbarrow",
    sku: "ISG-TL-205",
    name: "Heavy-Duty Steel Wheelbarrow",
    brand: "Assorted",
    category: "power-hand-tools",
    priceRwf: 0,
    unit: "unit",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-steel-wheelbarrows.webp",
    shortDescription:
      "Green painted steel-tray site wheelbarrow with a rubber-tyred wheel for hauling sand, aggregate, blocks and mortar.",
    specs: [
      { label: "Tray", value: "Painted steel" },
      { label: "Colour", value: "Green" },
      { label: "Recommended Use", value: "Sand, aggregate, blocks & mortar" },
    ],
  },
  {
    id: "prod-tl-06",
    slug: "abrasive-cutting-grinding-discs",
    sku: "ISG-TL-206",
    name: "Abrasive Cutting & Grinding Discs (Assorted Sizes)",
    brand: "Assorted",
    category: "power-hand-tools",
    priceRwf: 0,
    unit: "piece",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-cutting-grinding-discs.webp",
    shortDescription:
      "Thin cutting discs and thicker grinding discs for angle grinders, stocked in several diameters for metal fabrication and site work.",
    specs: [
      { label: "Fits", value: "Angle grinders" },
      { label: "Types", value: "Cutting & grinding" },
      { label: "Sizes", value: "Assorted: tell us the diameter you need" },
    ],
  },
  {
    id: "prod-tl-07",
    slug: "heavy-duty-stillson-pipe-wrench",
    sku: "ISG-TL-207",
    name: "JRSDRIVE Heavy-Duty Stillson Pipe Wrench",
    brand: "JRSDRIVE",
    category: "power-hand-tools",
    priceRwf: 0,
    unit: "unit",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-pipe-wrench.webp",
    shortDescription:
      "Drop-forged serrated jaw Stillson pipe wrench with heavy cast-iron handle for gripping and turning threaded GI pipes and brass fittings.",
    specs: [
      { label: "Jaw Material", value: "Hardened Drop-Forged Steel" },
      { label: "Handle", value: "Red Enamel Cast Iron" },
      { label: "Recommended Use", value: "GI pipes, valves & plumbing installations" },
    ],
  },

  // Plumbing & Sanitary (8)
  {
    id: "prod-pl-01",
    slug: "ppr-pn20-pressure-pipe-25mm-4m",
    sku: "ISG-PL-301",
    name: "Green PPR Hot & Cold Pressure Pipe Ø25mm (4m)",
    brand: "Aquatherm",
    category: "plumbing-sanitary",
    priceRwf: 6800,
    unit: "4m pipe",
    bulkMinQty: 30,
    bulkDiscountPercent: 10,
    stockStatus: "In Stock",
    featured: true,
    image: "/images/prod-ppr-pipe-25mm.webp",
    shortDescription:
      "Virgin polypropylene random copolymer pipe rated PN20 for potable hot and cold water supply risers and distribution.",
    specs: [
      { label: "Outer Diameter", value: "25 mm (3/4\" equiv.)" },
      { label: "Length", value: "4 meters" },
      { label: "Pressure Rating", value: "PN20 (20 bar at 20°C)" },
      { label: "Max Temp", value: "95°C Continuous" },
    ],
  },
  {
    id: "prod-pl-02",
    slug: "peglar-heavy-brass-gate-valve-1-inch",
    sku: "ISG-PL-302",
    name: "Heavy Forged Brass Gate Valve 1\" BSP",
    brand: "Pegler",
    category: "plumbing-sanitary",
    priceRwf: 18500,
    unit: "unit",
    bulkMinQty: 15,
    bulkDiscountPercent: 10,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/prod-brass-gate-valve.webp",
    shortDescription:
      "Full-bore forged brass isolation gate valve with non-rising stem and red cast-iron wheel handle for main water lines.",
    specs: [
      { label: "Thread Size", value: "1 inch BSP Female" },
      { label: "Body Material", value: "Forged Brass CW617N" },
      { label: "Pressure Rating", value: "PN16" },
      { label: "Handle", value: "Epoxy-coated Wheel" },
    ],
  },
  {
    id: "prod-pl-03",
    slug: "upvc-drainage-waste-pipe-110mm-6m",
    sku: "ISG-PL-303",
    name: "Heavy-Wall uPVC Soil & Drainage Pipe 110mm (6m)",
    brand: "RwaPipe",
    category: "plumbing-sanitary",
    priceRwf: 24500,
    unit: "6m pipe",
    bulkMinQty: 20,
    bulkDiscountPercent: 8,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/prod-upvc-pipe.jpg",
    shortDescription:
      "Ring-seal socketed 110mm uPVC underground and vertical stack drainage pipe engineered for long-term corrosion resistance.",
    specs: [
      { label: "Nominal Diameter", value: "110 mm" },
      { label: "Length", value: "6 meters" },
      { label: "Wall Thickness", value: "3.2 mm (SN4)" },
      { label: "Joint Type", value: "Rubber Ring Push-Fit" },
    ],
  },
  {
    id: "prod-pl-04",
    slug: "grohe-brushed-chrome-basin-mixer-tap",
    sku: "ISG-PL-304",
    name: "Single-Lever Brushed Chrome Basin Mixer Tap",
    brand: "Grohe",
    category: "plumbing-sanitary",
    priceRwf: 69000,
    unit: "unit",
    bulkMinQty: 6,
    bulkDiscountPercent: 12,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/prod-basin-tap.jpg",
    shortDescription:
      "Solid brass-core architectural bathroom mixer with ceramic disc cartridge, aerator, and braided stainless supply hoses.",
    specs: [
      { label: "Cartridge", value: "35 mm Ceramic Disc" },
      { label: "Finish", value: "Brushed Chrome" },
      { label: "Connections", value: "2 × 1/2\" Braided Flex" },
      { label: "Flow Rate", value: "5.7 L/min Eco Aerator" },
    ],
  },

  // --- Added from shop photos. TODO: confirm brand, unit, stock and specs, and enter priceRwf.
  // priceRwf: 0 means "price not entered yet": the site already shows "Price on request",
  // but quote totals exclude these lines until a real price is set. ---
  {
    id: "prod-pl-05",
    slug: "green-ppr-fittings-assortment",
    sku: "ISG-PL-305",
    name: "Green PPR Fittings (Elbows, Tees, Unions & Valves)",
    brand: "Assorted",
    category: "plumbing-sanitary",
    priceRwf: 0,
    unit: "piece",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "Bulk Order",
    featured: false,
    image: "/images/prod-ppr-fittings.webp",
    shortDescription:
      "Green PPR pressure fittings including elbows, tees, couplers, threaded unions, pipe clips and stop valves, to match PPR hot and cold pipe.",
    specs: [
      { label: "Material", value: "PPR" },
      { label: "Joining Method", value: "Heat fusion" },
      { label: "Compatible With", value: "Green PPR pressure pipe" },
    ],
  },
  {
    id: "prod-pl-06",
    slug: "brass-ball-valve-threaded",
    sku: "ISG-PL-306",
    name: "Brass Ball Valve (Threaded, Lever Handle)",
    brand: "Assorted",
    category: "plumbing-sanitary",
    priceRwf: 0,
    unit: "unit",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "Bulk Order",
    featured: false,
    image: "/images/prod-brass-ball-valve.webp",
    shortDescription:
      "Brass ball valve with female threaded ends and a lever handle, for isolating water lines.",
    specs: [
      { label: "Body", value: "Brass" },
      { label: "Ends", value: "Female threaded" },
      { label: "Handle", value: "Lever" },
    ],
  },
  {
    id: "prod-pl-07",
    slug: "heavy-duty-square-manhole-inspection-cover-30x30",
    sku: "ISG-PL-307",
    name: "Heavy-Duty Square Manhole & Inspection Covers (Black Bull 30×30)",
    brand: "Black Bull",
    category: "plumbing-sanitary",
    priceRwf: 0,
    unit: "unit",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-manhole-covers.webp",
    shortDescription:
      "Square anti-slip drainage and inspection chamber covers with integrated lifting handle, stocked in 30×30 cm and larger chamber sizes.",
    specs: [
      { label: "Standard Size", value: "30 × 30 cm (Assorted sizes stocked)" },
      { label: "Surface", value: "Anti-slip tread with lifting handle" },
      { label: "Recommended Use", value: "Drainage chambers, gullies & septic access" },
    ],
  },
  {
    id: "prod-pl-08",
    slug: "galvanized-iron-gi-steel-water-pipe-6m",
    sku: "ISG-PL-308",
    name: "Galvanized Iron (GI) Steel Water Pipes (6m)",
    brand: "Assorted",
    category: "plumbing-sanitary",
    priceRwf: 0,
    unit: "6m length",
    bulkMinQty: 15,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/yard-gi-pipes.webp",
    shortDescription:
      "Hot-dip galvanized steel circular pipes in 6-meter lengths for exposed water mains, borehole risers, railings and structural frameworks.",
    specs: [
      { label: "Length", value: "6 meters" },
      { label: "Finish", value: "Hot-Dip Galvanized Steel" },
      { label: "Sizes", value: "1/2\" to 4\" NB (Specify diameter on quote)" },
    ],
  },

  // Electrical & Lighting (6)
  {
    id: "prod-el-01",
    slug: "pure-copper-twin-earth-cable-2-5mm-100m",
    sku: "ISG-EL-401",
    name: "Pure Copper Twin & Earth Cable 2.5mm² (100m)",
    brand: "EastAfrica Cable",
    category: "electrical-lighting",
    priceRwf: 112000,
    unit: "100m coil",
    bulkMinQty: 5,
    bulkDiscountPercent: 6,
    stockStatus: "In Stock",
    featured: true,
    image: "/images/prod-twin-earth-cable.webp",
    shortDescription:
      "100% annealed electrolytic copper PVC-insulated socket ring main cable compliant with IEC and BS 6004 standards.",
    specs: [
      { label: "Conductor Area", value: "2 × 2.5 mm² + 1.5 mm² CPC" },
      { label: "Coil Length", value: "100 meters" },
      { label: "Voltage Rating", value: "300 / 500 V" },
      { label: "Core Material", value: "99.9% Pure Copper" },
    ],
  },
  {
    id: "prod-el-02",
    slug: "schneider-12-way-mcb-distribution-board",
    sku: "ISG-EL-402",
    name: "12-Way Flush Steel MCB Distribution Board + Isolator",
    brand: "Schneider",
    category: "electrical-lighting",
    priceRwf: 64000,
    unit: "unit",
    bulkMinQty: 6,
    bulkDiscountPercent: 8,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/prod-mcb-board.jpg",
    shortDescription:
      "Powder-coated steel consumer unit pre-fitted with 100A main isolator, neutral/earth terminal bars, and DIN rail.",
    specs: [
      { label: "Ways / Modules", value: "12-Way Single Phase" },
      { label: "Main Incomer", value: "100A DP Isolator Included" },
      { label: "Enclosure Rating", value: "IP40 Powder-Coated Steel" },
      { label: "Mounting", value: "Flush / Recessed Wall" },
    ],
  },
  {
    id: "prod-el-03",
    slug: "philips-100w-ip66-industrial-led-floodlight",
    sku: "ISG-EL-403",
    name: "100W Industrial IP66 LED Site & Compound Floodlight",
    brand: "Philips",
    category: "electrical-lighting",
    priceRwf: 48000,
    unit: "unit",
    bulkMinQty: 8,
    bulkDiscountPercent: 10,
    stockStatus: "In Stock",
    featured: true,
    image: "/images/prod-led-floodlight-100w.webp",
    shortDescription:
      "Die-cast aluminum 13,000-lumen daylight floodlight with surge protection for construction yards, warehouses, and perimeters.",
    specs: [
      { label: "Power / Output", value: "100 W / 13,000 lm" },
      { label: "Color Temp", value: "6500K Cool Daylight" },
      { label: "Ingress Rating", value: "IP66 Weatherproof" },
      { label: "Surge Protection", value: "4 kV Integrated" },
    ],
  },
  {
    id: "prod-el-04",
    slug: "legrand-matte-slate-2gang-switch-socket-bundle",
    sku: "ISG-EL-404",
    name: "13A Switched Double Socket + USB-C (Matte Slate)",
    brand: "Legrand",
    category: "electrical-lighting",
    priceRwf: 16500,
    unit: "unit",
    bulkMinQty: 20,
    bulkDiscountPercent: 12,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/prod-double-socket-usbc.webp",
    shortDescription:
      "Architectural brushed slate double wall socket with integrated 20W USB-C fast charging port and child-safe shutters.",
    specs: [
      { label: "Rating", value: "13A 250V AC (BS 1363)" },
      { label: "USB Output", value: "5V/3A, 9V/2.22A (20W PD)" },
      { label: "Plate Finish", value: "Matte Charcoal Polycarbonate" },
      { label: "Back Box Depth", value: "35 mm Minimum" },
    ],
  },

  // --- Added from shop photos. TODO: confirm brand, unit, stock and specs, and enter priceRwf.
  // priceRwf: 0 means "price not entered yet": the site already shows "Price on request",
  // but quote totals exclude these lines until a real price is set. ---
  {
    id: "prod-el-05",
    slug: "pvc-insulated-electrical-wire-coils",
    sku: "ISG-EL-405",
    name: "PVC-Insulated Electrical Wire Coils (Colour-Coded)",
    brand: "Assorted",
    category: "electrical-lighting",
    priceRwf: 0,
    unit: "coil",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-electrical-wire-coils.webp",
    shortDescription:
      "Colour-coded PVC-insulated wire coils, including red, black, blue and green/yellow earth, for domestic and commercial wiring.",
    specs: [
      { label: "Insulation", value: "PVC" },
      { label: "Colours", value: "Red, black, blue, green/yellow" },
      { label: "Sold", value: "Per coil" },
    ],
  },
  {
    id: "prod-el-06",
    slug: "rigid-pvc-electrical-conduit-pipes-black",
    sku: "ISG-EL-406",
    name: "Heavy-Gauge Black PVC Electrical Conduit Pipes (4m)",
    brand: "Assorted",
    category: "electrical-lighting",
    priceRwf: 0,
    unit: "4m pipe",
    bulkMinQty: 25,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-pvc-conduit-pipes.webp",
    shortDescription:
      "Heavy-gauge black rigid PVC electrical conduit pipes (Tube PVC Électrique) stocked in bundles for wall chasing, concrete slab casting, and cable protection.",
    specs: [
      { label: "Material", value: "Heavy-Gauge Rigid PVC (Flame Retardant)" },
      { label: "Diameters", value: "20 mm & 25 mm (Specify size on quote)" },
      { label: "Standard Length", value: "4 meters (Bundled for bulk orders)" },
      { label: "Application", value: "Wall Chasing, Dalle Slabs & Cable Routing" },
    ],
  },

  // Paints & Finishes (5)
  {
    id: "prod-pt-01",
    slug: "ameki-weatherguard-exterior-emulsion-20l",
    sku: "ISG-PT-501",
    name: "Weatherguard UV-Shield Exterior Emulsion (20L)",
    brand: "Ameki",
    category: "paints-finishes",
    priceRwf: 68000,
    unit: "20L bucket",
    bulkMinQty: 10,
    bulkDiscountPercent: 8,
    stockStatus: "In Stock",
    featured: true,
    image: "/images/prod-paint-weatherguard-20l.webp",
    shortDescription:
      "High-opacity tropical exterior acrylic paint formulated to resist Kigali UV sun, heavy rain, and fungal growth.",
    specs: [
      { label: "Container Size", value: "20 Liters" },
      { label: "Coverage", value: "10–12 m² per Liter / Coat" },
      { label: "Finish", value: "Low-Sheen Smooth Matte" },
      { label: "Touch Dry", value: "30 Minutes (Recoat 3 hrs)" },
    ],
  },
  {
    id: "prod-pt-02",
    slug: "crown-washable-interior-silk-vinyl-20l",
    sku: "ISG-PT-502",
    name: "Washable Interior Silk Vinyl Emulsion (20L)",
    brand: "Crown",
    category: "paints-finishes",
    priceRwf: 74500,
    unit: "20L bucket",
    bulkMinQty: 10,
    bulkDiscountPercent: 8,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/prod-paint-silk-vinyl.webp",
    shortDescription:
      "Low-VOC wipeable interior silk finish ideal for living rooms, corridors, offices, schools, and hospitality interiors.",
    specs: [
      { label: "Container Size", value: "20 Liters" },
      { label: "Washability", value: "Class 1 Scrub Resistant" },
      { label: "Finish", value: "Mid-Sheen Architectural Silk" },
      { label: "Base", value: "Water-Based Low Odor" },
    ],
  },
  {
    id: "prod-pt-03",
    slug: "plascon-anti-corrosive-red-oxide-primer-5l",
    sku: "ISG-PT-503",
    name: "Anti-Corrosive Red Oxide Steel Primer (5L)",
    brand: "Plascon",
    category: "paints-finishes",
    priceRwf: 26500,
    unit: "5L tin",
    bulkMinQty: 12,
    bulkDiscountPercent: 10,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/prod-red-oxide-primer-5l.webp",
    shortDescription:
      "Fast-drying alkyd zinc-phosphate rust-inhibiting primer for gates, roof trusses, window grills, and structural steel.",
    specs: [
      { label: "Container Size", value: "5 Liters" },
      { label: "Theoretical Spread", value: "9–11 m²/L" },
      { label: "Thinner", value: "Mineral Turpentine" },
      { label: "Application", value: "Brush, Roller, Airless Spray" },
    ],
  },
  {
    id: "prod-pt-04",
    slug: "pro-microfiber-roller-brush-finishing-kit",
    sku: "ISG-PT-504",
    name: "Pro Contractor 9\" Microfiber Roller & Brush Set (6-Pc)",
    brand: "Ingco Pro",
    category: "paints-finishes",
    priceRwf: 22000,
    unit: "set",
    bulkMinQty: 10,
    bulkDiscountPercent: 12,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/prod-paint-roller.jpg",
    shortDescription:
      "Lint-free 12mm nap rollers, heavy-duty steel frame, paint tray, and angled cutting-in brush for crisp wall finishes.",
    specs: [
      { label: "Roller Width", value: "230 mm (9 inch)" },
      { label: "Nap Depth", value: "12 mm High-Density Microfiber" },
      { label: "Includes", value: "2 Sleeves, Frame, Tray, 2 Brushes" },
      { label: "Extension Fit", value: "Standard Threaded Pole" },
    ],
  },

  // --- Added from shop photo. TODO: confirm stock and enter priceRwf (0 = price not entered yet). ---
  {
    id: "prod-pt-05",
    slug: "amaco-paints-matt-emulsion-20l",
    sku: "ISG-PT-505",
    name: "Amaco Paints Matt Emulsion (20L)",
    brand: "Amaco Paints",
    category: "paints-finishes",
    priceRwf: 0,
    unit: "20L jerrycan",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-amaco-matt-emulsion.webp",
    shortDescription:
      "Matt emulsion (latex) wall paint supplied in 20-litre jerrycans, for painting walls and ceilings.",
    specs: [
      { label: "Finish", value: "Matt" },
      { label: "Type", value: "Emulsion (latex)" },
      { label: "Pack Size", value: "20 L jerrycan" },
    ],
  },

  // Steel, Roofing & Fasteners (9)
  {
    id: "prod-sf-01",
    slug: "galvanized-box-profile-roofing-sheet-28g-3m",
    sku: "ISG-SF-601",
    name: "Pre-Painted Box-Profile Roofing Sheet 28G (3.0m)",
    brand: "Safintra",
    category: "steel-fasteners",
    priceRwf: 23500,
    unit: "3m sheet",
    bulkMinQty: 25,
    bulkDiscountPercent: 6,
    stockStatus: "In Stock",
    featured: true,
    image: "/images/prod-roof-sheets.jpg",
    shortDescription:
      "AZ150 aluminium-zinc coated charcoal box-profile roofing sheet offering long-life corrosion resistance and clean ribs.",
    specs: [
      { label: "Gauge / Thickness", value: "28 Gauge (0.40 mm TCT)" },
      { label: "Sheet Dimensions", value: "3.0 m × 0.87 m Cover" },
      { label: "Coating", value: "AZ150 Aluzinc + Matte Charcoal" },
      { label: "Profile", value: "IT4 Box Rib" },
    ],
  },
  {
    id: "prod-sf-02",
    slug: "square-hollow-section-steel-tube-40x40x2mm-6m",
    sku: "ISG-SF-602",
    name: "Square Hollow Section Steel Tube 40×40×2.0mm (6m)",
    brand: "SteelRwa",
    category: "steel-fasteners",
    priceRwf: 29800,
    unit: "6m length",
    bulkMinQty: 20,
    bulkDiscountPercent: 7,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/yard-shs-tubes.webp",
    shortDescription:
      "Cold-formed structural mild steel square tube for perimeter gates, roof purlins, shelving frames, and fabrication.",
    specs: [
      { label: "Section Size", value: "40 × 40 mm" },
      { label: "Wall Thickness", value: "2.0 mm" },
      { label: "Length", value: "6 meters" },
      { label: "Steel Grade", value: "S235JR Mild Steel" },
    ],
  },
  {
    id: "prod-sf-03",
    slug: "m12x100-heavy-duty-sleeve-anchor-bolts-box-25",
    sku: "ISG-SF-603",
    name: "M12×100mm Zinc-Plated Concrete Anchor Bolts (Box of 25)",
    brand: "Fischer",
    category: "steel-fasteners",
    priceRwf: 28000,
    unit: "box of 25",
    bulkMinQty: 8,
    bulkDiscountPercent: 10,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/prod-screws.jpg",
    shortDescription:
      "High-load expansion sleeve anchors for securing steel baseplates, machinery, handrails, and structural brackets into concrete.",
    specs: [
      { label: "Anchor Size", value: "M12 × 100 mm" },
      { label: "Drill Bit Needed", value: "12 mm SDS-Plus" },
      { label: "Pack Quantity", value: "25 Anchors" },
      { label: "Finish", value: "Yellow Zinc Passivated" },
    ],
  },
  {
    id: "prod-sf-04",
    slug: "contractor-ppe-safety-kit-helmet-vest-gloves",
    sku: "ISG-SF-604",
    name: "EN397 Site Safety Kit (Helmet, Hi-Vis Vest & Gloves)",
    brand: "Delta Plus",
    category: "steel-fasteners",
    priceRwf: 19500,
    unit: "kit",
    bulkMinQty: 15,
    bulkDiscountPercent: 12,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-hard-hats.webp",
    shortDescription:
      "Complete site compliance bundle with ratchet-adjust ABS hard hat, reflective contractor vest, and cut-resistant grip gloves.",
    specs: [
      { label: "Helmet Standard", value: "EN 397 ABS Shell" },
      { label: "Vest Class", value: "EN ISO 20471 Class 2" },
      { label: "Gloves", value: "Nitrile-Coated Cut Level 3" },
      { label: "Color", value: "Safety Yellow / High-Vis" },
    ],
  },

  // --- Added from shop photos. TODO: confirm brand, unit, stock and specs, and enter priceRwf.
  // priceRwf: 0 means "price not entered yet": the site already shows "Price on request",
  // but quote totals exclude these lines until a real price is set. ---
  {
    id: "prod-sf-05",
    slug: "welded-wire-reinforcement-mesh-sheets",
    sku: "ISG-SF-605",
    name: "Welded Wire Reinforcement Mesh Sheets",
    brand: "Assorted",
    category: "steel-fasteners",
    priceRwf: 0,
    unit: "sheet",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-welded-mesh-sheets.webp",
    shortDescription:
      "Flat welded steel mesh sheets for reinforcing slabs, screeds, paving and floors.",
    specs: [
      { label: "Form", value: "Flat sheets" },
      { label: "Recommended Use", value: "Slabs, screeds & floors" },
    ],
  },
  {
    id: "prod-sf-06",
    slug: "pvc-coated-green-welded-wire-mesh-roll",
    sku: "ISG-SF-606",
    name: "PVC-Coated Green Welded Wire Mesh (Roll)",
    brand: "Assorted",
    category: "steel-fasteners",
    priceRwf: 0,
    unit: "roll",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "Bulk Order",
    featured: false,
    image: "/images/shop-pvc-coated-wire-mesh.webp",
    shortDescription:
      "Green PVC-coated welded wire mesh in rolls for fencing, gardens, enclosures and animal pens.",
    specs: [
      { label: "Coating", value: "Green PVC" },
      { label: "Form", value: "Roll" },
      { label: "Recommended Use", value: "Fencing & enclosures" },
    ],
  },
  {
    id: "prod-sf-07",
    slug: "common-wire-nails",
    sku: "ISG-SF-607",
    name: "Common Wire Nails (Sold by Weight)",
    brand: "Assorted",
    category: "steel-fasteners",
    priceRwf: 0,
    unit: "kg",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-wire-nails.webp",
    shortDescription:
      "Steel wire nails for carpentry, formwork and general construction, sold loose by the kilogram.",
    specs: [
      { label: "Material", value: "Steel wire" },
      { label: "Sold", value: "Loose, per kg" },
      { label: "Recommended Use", value: "Carpentry & formwork" },
    ],
  },
  {
    id: "prod-sf-08",
    slug: "leather-welding-gloves",
    sku: "ISG-SF-608",
    name: "Heavy-Duty Leather Welding Gloves (Long Cuff)",
    brand: "Assorted",
    category: "steel-fasteners",
    priceRwf: 0,
    unit: "pair",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "Bulk Order",
    featured: false,
    image: "/images/shop-leather-welding-gloves.webp",
    shortDescription:
      "Red split-leather long-cuff gloves for welding, grinding and heavy site handling.",
    specs: [
      { label: "Material", value: "Leather" },
      { label: "Cuff", value: "Long" },
      { label: "Colour", value: "Red" },
    ],
  },
  {
    id: "prod-sf-09",
    slug: "safety-ear-muffs",
    sku: "ISG-SF-609",
    name: "Safety Ear Muffs (Hearing Protection)",
    brand: "Assorted",
    category: "steel-fasteners",
    priceRwf: 0,
    unit: "unit",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-safety-ear-muffs.webp",
    shortDescription:
      "Adjustable headband ear defenders for noisy work such as grinding, drilling and demolition.",
    specs: [
      { label: "Type", value: "Headband ear defenders" },
      { label: "Colour", value: "Red & black" },
      { label: "Recommended Use", value: "Grinding, drilling & demolition" },
    ],
  },
  {
    id: "prod-sf-10",
    slug: "assorted-wood-drywall-self-tapping-screws-vise",
    sku: "ISG-SF-610",
    name: "Assorted Wood, Drywall & Self-Tapping Screws (Vise)",
    brand: "Assorted",
    category: "steel-fasteners",
    priceRwf: 0,
    unit: "box",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-assorted-screws.webp",
    shortDescription:
      "Zinc-plated, yellow-passivated and black phosphate drywall, wood and metal self-tapping screws stocked across common site lengths.",
    specs: [
      { label: "Types", value: "Drywall, chipboard/wood & self-tapping" },
      { label: "Local Trade Name", value: "Vise" },
      { label: "Finishes", value: "Black phosphate, zinc & yellow passivated" },
    ],
  },
  {
    id: "prod-sf-11",
    slug: "green-fiberglass-insect-plastering-mesh-roll-agatimba",
    sku: "ISG-SF-611",
    name: "Green Fiberglass Insect & Plastering Mesh Roll (Agatimba)",
    brand: "Assorted",
    category: "steel-fasteners",
    priceRwf: 0,
    unit: "roll",
    bulkMinQty: 10,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-fiberglass-mesh-roll.webp",
    shortDescription:
      "Fine-weave green mesh roll (agatimba) for window mosquito screens, vents, plaster crack reinforcement and light site screening.",
    specs: [
      { label: "Form", value: "Continuous roll" },
      { label: "Local Trade Name", value: "Agatimba" },
      { label: "Colour", value: "Green" },
    ],
  },
  {
    id: "prod-sf-12",
    slug: "rectangular-square-hollow-steel-tubes-rack-6m",
    sku: "ISG-SF-612",
    name: "Rectangular & Square Hollow Steel Tubes — Multi-Size (6m)",
    brand: "SteelRwa",
    category: "steel-fasteners",
    priceRwf: 0,
    unit: "6m length",
    bulkMinQty: 20,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/shop-hollow-steel-rack.webp",
    shortDescription:
      "Full range of RHS and SHS mild steel hollow sections (20×20 up to 100×100mm, 1.2mm–4.0mm wall) for trusses, gates, steel doors and canopies.",
    specs: [
      { label: "Profiles", value: "RHS & SHS Mild Steel" },
      { label: "Length", value: "6 meters" },
      { label: "Wall Thickness", value: "1.2 mm – 4.0 mm (Specify on quote)" },
    ],
  },
  {
    id: "prod-sf-13",
    slug: "mild-steel-equal-angle-bars-6m",
    sku: "ISG-SF-613",
    name: "Mild Steel Equal Angle Bars (6m)",
    brand: "SteelRwa",
    category: "steel-fasteners",
    priceRwf: 0,
    unit: "6m length",
    bulkMinQty: 15,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/yard-angle-bars.webp",
    shortDescription:
      "Hot-rolled mild steel L-section angle iron in 6-meter lengths for roof trusses, door/window frames, brackets and structural bracing.",
    specs: [
      { label: "Profile", value: "Equal Angle Iron (L-Section)" },
      { label: "Length", value: "6 meters" },
      { label: "Sizes", value: "25×25 mm up to 75×75 mm" },
    ],
  },
  {
    id: "prod-sf-14",
    slug: "mild-steel-diamond-chequered-plates",
    sku: "ISG-SF-614",
    name: "Mild Steel Diamond Chequered Plates",
    brand: "SteelRwa",
    category: "steel-fasteners",
    priceRwf: 0,
    unit: "sheet",
    bulkMinQty: 5,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/yard-chequered-plates.webp",
    shortDescription:
      "Anti-slip raised-pattern mild steel tread plates for stair treads, vehicle ramps, industrial walkways, truck beds and trench covers.",
    specs: [
      { label: "Pattern", value: "Raised Diamond / Teardrop Tread" },
      { label: "Material", value: "Hot-Rolled Mild Steel" },
      { label: "Thickness", value: "2.0 mm – 6.0 mm (Specify on quote)" },
    ],
  },
  {
    id: "prod-sf-15",
    slug: "galvanized-chain-link-fencing-roll",
    sku: "ISG-SF-615",
    name: "Galvanized Chain-Link Security Fencing Roll",
    brand: "Assorted",
    category: "steel-fasteners",
    priceRwf: 0,
    unit: "roll",
    bulkMinQty: 5,
    bulkDiscountPercent: 0,
    stockStatus: "In Stock",
    featured: false,
    image: "/images/yard-chainlink.webp",
    shortDescription:
      "Heavy-gauge galvanized diamond-weave chain-link fencing rolls for compound perimeters, construction plots, warehouses and farms.",
    specs: [
      { label: "Finish", value: "Galvanized Steel Wire" },
      { label: "Form", value: "Standard Perimeter Roll" },
      { label: "Recommended Use", value: "Plot fencing, compounds & site security" },
    ],
  },
];

const CATEGORY_MAP = new Map<CategorySlug, Category>(
  CATEGORIES.map((category) => [category.slug, category]),
);

const PRODUCT_BY_SLUG = new Map<string, Product>(
  PRODUCTS.map((product) => [product.slug, product]),
);

export const PRODUCT_BY_ID = new Map<string, Product>(
  PRODUCTS.map((product) => [product.id, product]),
);

export function getCategoryBySlug(slug: CategorySlug): Category | undefined {
  return CATEGORY_MAP.get(slug);
}

export function getCategoryIndex(slug: CategorySlug): number {
  return CATEGORIES.findIndex((category) => category.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCT_BY_SLUG.get(slug);
}

export function getProductsByCategory(slug: CategorySlug): Product[] {
  return PRODUCTS.filter((product) => product.category === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((product) => product.featured);
}

export interface LinePricing {
  unitPrice: number;
  discountPercent: number;
  effectiveUnitPrice: number;
  lineSubtotal: number;
  lineSavings: number;
  lineTotal: number;
  bulkApplied: boolean;
}

export function calculateLinePricing(product: Product, quantity: number): LinePricing {
  const safeQty = Math.max(1, Math.floor(quantity));
  const bulkApplied = safeQty >= product.bulkMinQty && product.bulkDiscountPercent > 0;
  const discountPercent = bulkApplied ? product.bulkDiscountPercent : 0;
  const effectiveUnitPrice = Math.round(product.priceRwf * (1 - discountPercent / 100));
  const lineSubtotal = product.priceRwf * safeQty;
  const lineTotal = effectiveUnitPrice * safeQty;
  const lineSavings = lineSubtotal - lineTotal;

  return {
    unitPrice: product.priceRwf,
    discountPercent,
    effectiveUnitPrice,
    lineSubtotal,
    lineSavings,
    lineTotal,
    bulkApplied,
  };
}
