// Company facts. Every figure here comes from the company profile or the
// capability deck (Nov 2026); change it here and it changes site-wide.

export const FOUNDED_YEAR = 1995;

/** Whole years since founding; computed at build time so it never goes stale. */
export function yearsInBusiness(now = new Date()) {
  return now.getFullYear() - FOUNDED_YEAR;
}

export const siteConfig = {
  name: "Stallion Auto Parts",
  legalName: "Stallion Auto Parts Pvt. Ltd.",
  gstNumber: "09AACCS0085J1Z8",
  description:
    "Machined components, sheet-metal parts and assemblies for commercial-vehicle, railway, defence and industrial customers, made in two plants in Lucknow since 1995.",
  url: "https://www.stallionautoparts.com",
  domain: "stallionautoparts.com",
  phone: "+91 94150 86430",
  phoneHref: "+919415086430",
  email: "info@stallionautoparts.com",
  replyTime: "1 working day",
  city: "Lucknow",
  postalCode: "226019",
  region: "Uttar Pradesh",
  defaultOgImage: "/images/og-default.jpg",
  logoPath: "/images/logo.png",
};

export const plants = [
  {
    name: "Head Office and Plant 1",
    label: "Plant 1 · Machining",
    streetAddress: "D-3, UPSIDC Industrial Area, Chinhat–Dewa Road",
    work: "CNC turning and machining, grinding, spline rolling and broaching, induction hardening, tool room and CMM inspection.",
    imageSrc: "/images/plant/plant-1.jpg",
  },
  {
    name: "Plant 2",
    label: "Plant 2 · Sheet Metal",
    streetAddress: "1262S, Goila Industrial Area, Chinhat–Dewa Road",
    work: "Fibre-laser and plasma cutting, shearing, pressing from 20 t to 400 t, press-brake and tube bending, MIG, TIG and spot welding, and sub-assembly.",
    imageSrc: "/images/plant/plant-2.jpg",
  },
];

export function plantAddress(plant: (typeof plants)[number]) {
  return `${plant.streetAddress}, ${siteConfig.city} ${siteConfig.postalCode}, ${siteConfig.region}, India`;
}

export const certifications = ["ISO 9001 Certified", "IATF 16949 Certified"];

export const keyFigures = [
  {
    value: "1995",
    label: "Established in Lucknow",
    note: "Family-owned; two plants on Chinhat–Dewa Road.",
  },
  {
    value: "24",
    label: "CNC turning and machining",
    note: "10 CNC lathes, 3 VTLs, 8 VMCs, 2 drill-tap centres and 1 HMC.",
  },
  {
    value: "Ø700 mm",
    label: "Maximum turning diameter",
    note: "Diedesheim CNC VTL, with 800 mm vertical travel.",
  },
  {
    value: "400 t",
    label: "Largest press",
    note: "Verson mechanical press with cushion, 2,500 × 1,500 mm table.",
  },
];

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/products", label: "Products" },
  { href: "/quality", label: "Quality" },
  { href: "/contact", label: "Contact" },
];

export const rfqChecklist = [
  "Part drawing, with 3D model if available",
  "Material, heat treatment and finish specification",
  "Annual volume and batch size",
  "Target dates for samples and series supply",
  "For cast or forged parts: whether blanks are supplied or to be sourced by Stallion",
];

export const inspectionStages = [
  { title: "Drawing review", detail: "Feasibility and critical features agreed before quoting." },
  { title: "Incoming material", detail: "Mill certificate checked for every heat." },
  { title: "First-off approval", detail: "First part measured and signed off before the batch." },
  { title: "In-process checks", detail: "Go/no-go gauge at each operation." },
  { title: "Final inspection", detail: "Critical dimensions on the CMM and bore gauges." },
  { title: "Batch records", detail: "Report and material certificates travel with the batch." },
];

export type Sector = "vehicles" | "defence" | "railways" | "industrial";

export const sectors: Array<{
  id: Sector;
  label: string;
  summary: string;
  familySlugs: string[];
}> = [
  {
    id: "vehicles",
    label: "Commercial Vehicles and Automotive",
    summary: "Hubs, brackets, steering, shift and pedal parts for truck and bus OEMs and their Tier-1 suppliers.",
    familySlugs: ["machined-castings-and-forgings", "shafts-tubes-and-sheet-metal-parts"],
  },
  {
    id: "defence",
    label: "Defence and Aerospace",
    summary: "Components for Indian Ordnance Factories and Hindustan Aeronautics Ltd.",
    familySlugs: ["defence-components"],
  },
  {
    id: "railways",
    label: "Railways",
    summary: "Coach interior frames and the PAPIS box for Indian Railways coach factories.",
    familySlugs: ["railway-coach-components"],
  },
  {
    id: "industrial",
    label: "Industrial",
    summary: "Valve bodies, flanges, shafts and turned parts made to the customer's drawing.",
    familySlugs: [],
  },
];

export type Customer = {
  name: string;
  /** Extra names shown under a shared tile. */
  detail?: string;
  /** Omit when no clean logo file is held: the tile then shows the name. */
  logoSrc?: string;
  wide?: boolean;
};

// Approved customer names and grouping, brand kit (27 Nov 2026).
export const customerGroups: Array<{ sector: Sector; label: string; customers: Customer[] }> = [
  {
    sector: "vehicles",
    label: "Commercial vehicles and automotive",
    customers: [
      { name: "Tata Motors", logoSrc: "/partners/tata-motors.png" },
      { name: "Ashok Leyland", logoSrc: "/partners/Ashok-Leyland-Logo.jpg" },
      { name: "Switch Mobility", logoSrc: "/partners/switch-mobility.jpeg" },
      { name: "ZF", logoSrc: "/partners/zf-logo.png" },
      { name: "Omax Autos", logoSrc: "/partners/omax.svg" },
    ],
  },
  {
    sector: "defence",
    label: "Defence and aerospace",
    customers: [
      {
        name: "Indian Ordnance Factories",
        detail: "Ordnance Factory Kanpur · Small Arms Factory Kanpur · Gun Carriage Factory Jabalpur",
        logoSrc: "/partners/ordnance-factory.webp",
        wide: true,
      },
      { name: "Hindustan Aeronautics Ltd." },
    ],
  },
  {
    sector: "railways",
    label: "Railways",
    customers: [
      { name: "Modern Coach Factory Raebareli", logoSrc: "/partners/modern-coach-factory.jpg" },
      { name: "Rail Coach Factory Kapurthala" },
    ],
  },
  {
    sector: "industrial",
    label: "Industrial",
    customers: [
      { name: "Lohia Corp", logoSrc: "/partners/lohia-corp-new.jpg" },
      { name: "PTC Industries" },
    ],
  },
];
