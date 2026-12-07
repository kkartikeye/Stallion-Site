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
    "Machined components, sheet-metal parts and assemblies for commercial-vehicle, railway and defence customers, made in two plants in Lucknow since 1995.",
  url: "https://www.stallionautoparts.com",
  phone: "+91 9415086430",
  phoneHref: "+919415086430",
  email: "bharat@stallionautoparts.com",
  plants: [
    {
      name: "Head Office and Plant 1",
      role: "Machining, grinding and heat treatment",
      streetAddress: "D-3, UPSIDC Industrial Area, Chinhat–Dewa Road",
    },
    {
      name: "Plant 2",
      role: "Sheet-metal fabrication, welding and assembly",
      streetAddress: "1262S, Goila Industrial Area, Chinhat–Dewa Road",
    },
  ],
  city: "Lucknow",
  postalCode: "226019",
  region: "Uttar Pradesh",
  contactPerson: "Mr. Bharat Khanna, Managing Director",
  // 1200x630 share card generated from the facility entrance photo.
  defaultOgImage: "/images/og-default.jpg",
  logoPath: "/images/logo.png",
};

export const brandSignals = [
  "Established 1995",
  "Two plants in Lucknow",
  "24 CNC machines",
  "ISO 9001 and IATF 16949 certified",
];

export const credibilityHighlights = [
  {
    label: "Quality system",
    value: "ISO 9001 Certified and IATF 16949 Certified",
  },
  {
    label: "In-house processes",
    value: "Machining, grinding, induction hardening, sheet metal, welding and assembly",
  },
  {
    label: "Sectors",
    value: "Commercial vehicles, railways, defence and industrial",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/products", label: "Products" },
  { href: "/quality", label: "Quality" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { label: "Established", value: "1995" },
  { label: "Focus", value: "OEM Programs" },
  { label: "Capability", value: "Precision Machining" },
  { label: "Products", value: "Auto Components" },
];

export const capabilities = [
  {
    title: "CNC Turning and Machining",
    description:
      "24 CNC machines in Plant 1: 10 turning centres and lathes, 3 vertical turning lathes up to Ø700 mm and 800 mm height, 8 VMCs, 1 twin-pallet HMC and 2 drill-tap centres.",
  },
  {
    title: "Casting and Forging Machining",
    description:
      "Hubs, hanger brackets, valve bodies and flanges in SG iron and cast steel. Bores held to IT7 and Ra 1.6 µm, face runout to bore 0.03 mm, hole position Ø0.10 mm.",
  },
  {
    title: "Grinding, Spline Rolling and Hardening",
    description:
      "Cylindrical grinding to Ø270 mm with in-process gauging, centreless grinding, splines rolled to Ø63 mm on a 180 t roller, and CNC induction hardening from Ø10 to 250 mm.",
  },
  {
    title: "Sheet-Metal Fabrication",
    description:
      "Plant 2 cuts on a 6 kW fibre laser and plasma to 40 mm plate, presses from 20 t to 400 t, bends on a 160 t, 3 m press brake and bends tube to Ø70 mm.",
  },
  {
    title: "Welding and Sub-Assembly",
    description:
      "30 MIG and 2 TIG sets and a 250 kVA spot welder. Steering columns, pedal assemblies, hinges and welded structures are assembled on fixtures built in our tool room.",
  },
  {
    title: "Inspection and Gauging",
    description:
      "Six inspection stages from drawing review to dispatch. Critical dimensions are measured on an Electronica CNC CMM with an 800 × 1,000 × 600 mm measuring volume.",
  },
];

export const products = [
  {
    title: "Gear Blanks",
    href: "/products/crown-wheels-and-gears",
    description:
      "Turned and machined blanks prepared for downstream gear cutting and repeatable production quality.",
    imageSrc: "/images/gear-blanks.png",
  },
  {
    title: "Steering Column Assemblies",
    href: "/products/steering-systems",
    description:
      "Machined and assembled steering column components built for fit, function, and production consistency.",
    imageSrc: "/images/Steering-Column-Assemblies..jpg",
  },
  {
    title: "Shift Lever Assemblies",
    href: "/products/lever-and-pedal-systems",
    description:
      "Lever and linkage assemblies manufactured for dependable performance in automotive applications.",
    imageSrc: "/images/Black-Gear-Shift-Lever..jpg",
  },
  {
    title: "Clutch and Pedal Assemblies",
    href: "/products/lever-and-pedal-systems",
    description:
      "Clutch, brake and accelerator pedal assemblies, pressed, welded and assembled in Plant 2.",
    imageSrc: "/images/clutch-brake-pedal.png",
  },
  {
    title: "Steering Arms",
    href: "/products/steering-systems",
    description:
      "Steering arms machined from castings and forgings on our VMCs.",
    imageSrc: "/images/Automotive-Steering-Arms..jpg",
  },
  {
    title: "Door Hinges",
    href: "/products/hubs-pulleys-and-support-parts",
    description:
      "Automotive hinge components produced with attention to strength, alignment, and repeatability.",
    imageSrc: "/images/Automobile-Door-Hinge..jpg",
  },
  {
    title: "Clutch Release Yokes",
    href: "/products/clutch-housings-and-actuation",
    description:
      "Machined yoke components built for consistent operation in clutch actuation systems.",
    imageSrc: "/images/Clutch-Release-Yoke..jpg",
  },
  {
    title: "Engine Pulleys",
    href: "/products/hubs-pulleys-and-support-parts",
    description:
      "Cast and machined pulley components suited to demanding automotive and industrial use cases.",
    imageSrc: "/images/Cast-Iron-Diesel-Engine-Pulley..jpg",
  },
];

export type Customer = {
  name: string;
  /** Omit when no clean logo file is held: the tile then shows the name. */
  logoSrc?: string;
  logoClassName?: string;
  logoContainerClassName?: string;
};

// Names and order follow the approved customer list in the brand kit (27 Nov 2026).
export const trustedPartners: Customer[] = [
  {
    name: "Tata Motors",
    logoSrc: "/partners/tata-motors.png",
    logoClassName: "scale-[1.42]",
    logoContainerClassName: "h-[4.1rem] w-[7.5rem] sm:h-[4.75rem] sm:w-[8.75rem]",
  },
  {
    name: "Ashok Leyland",
    logoSrc: "/partners/Ashok-Leyland-Logo.jpg",
    logoClassName: "scale-[1.24]",
    logoContainerClassName: "w-[9.5rem] sm:w-[11.25rem]",
  },
  {
    name: "Switch Mobility",
    logoSrc: "/partners/switch-mobility.jpeg",
    logoClassName: "scale-[1.1]",
    logoContainerClassName: "w-[8.75rem] sm:w-[10.5rem]",
  },
  {
    name: "ZF",
    logoSrc: "/partners/zf-logo.png",
    logoClassName: "scale-[1.1]",
    logoContainerClassName: "h-[4.6rem] w-[4.6rem] sm:h-[5.35rem] sm:w-[5.35rem]",
  },
  {
    name: "Omax Autos",
    logoSrc: "/partners/omax.svg",
    logoClassName: "scale-[1.14]",
    logoContainerClassName: "w-[8.75rem] sm:w-[10.25rem]",
  },
  {
    name: "Indian Ordnance Factories",
    logoSrc: "/partners/ordnance-factory.webp",
    logoClassName: "scale-[1.14]",
    logoContainerClassName: "h-[4.6rem] w-[4.6rem] sm:h-[5.35rem] sm:w-[5.35rem]",
  },
  { name: "Hindustan Aeronautics Ltd." },
  {
    name: "Modern Coach Factory Raebareli",
    logoSrc: "/partners/modern-coach-factory.jpg",
    logoClassName: "scale-[1.12]",
    logoContainerClassName: "h-[4.6rem] w-[4.6rem] sm:h-[5.35rem] sm:w-[5.35rem]",
  },
  { name: "Rail Coach Factory Kapurthala" },
  {
    name: "Lohia Corp",
    logoSrc: "/partners/lohia-corp-new.jpg",
    logoClassName: "scale-[1.08]",
    logoContainerClassName: "w-[9.75rem] sm:w-[11.5rem]",
  },
  { name: "PTC Industries" },
];
