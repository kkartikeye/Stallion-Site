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
    "OEM-grade machined components and sub-assemblies for global automotive supply chains.",
  url: "https://www.stallionautoparts.com",
  phone: "+91 9415086430",
  phoneHref: "+919415086430",
  email: "bharat@stallionautoparts.com",
  address:
    "D-3, UPSIDC Industrial Area, Chinhut Dewa Road, Lucknow - 226019, Uttar Pradesh, India",
  contactPerson: "Mr. Bharat Khanna, Managing Director",
  // 1200x630 share card generated from the facility entrance photo.
  defaultOgImage: "/images/og-default.jpg",
  logoPath: "/images/logo.png",
};

export const brandSignals = [
  "Established 1995",
  "5,200 m² facility",
  "200+ employees",
  "OEM and export support",
];

export const credibilityHighlights = [
  {
    label: "Quality mindset",
    value: "ISO 9001:2015 and IATF 16949-aligned operating discipline",
  },
  {
    label: "Manufacturing base",
    value: "Precision machining, fabrication, and sub-assemblies",
  },
  {
    label: "Program fit",
    value: "Truck, bus, railway, and industrial supply",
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
    title: "Precision CNC Machining",
    description:
      "Machining support for repeatable production across shafts, flanges, valve bodies, gear blanks, and other customer-specific components — delivering the batch consistency OEM production lines depend on.",
  },
  {
    title: "Fabricated Components",
    description:
      "Fabrication capability for brackets, hinge hardware, pedal-side parts, and engineered assemblies that require dependable process control, built for programs where late delivery isn't an option.",
  },
  {
    title: "Sub-Assembly Manufacturing",
    description:
      "Structured assembly support for programs that need coordinated manufacturing across machined parts, fabricated items, and linked bought-out inputs — reducing supplier coordination burden for the customer.",
  },
  {
    title: "OEM Supply Support",
    description:
      "Production planning and execution aligned with OEM expectations around reliability, responsiveness, continuity of supply, and batch discipline — so sourcing teams have one less risk to manage.",
  },
  {
    title: "Export-Oriented Manufacturing",
    description:
      "A manufacturing approach designed to support international customers with consistent output, drawing-led execution, and commercial readiness — giving overseas buyers a reliable, direct-source manufacturing partner.",
  },
  {
    title: "Quality System Discipline",
    description:
      "Operating practices built around ISO 9001:2015 and IATF 16949-aligned quality expectations — ensuring the discipline required for long-term OEM programs is part of everyday operations, not a separate audit exercise.",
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
      "Fabricated and machined pedal-side components produced for durability and reliable dimensional control.",
    imageSrc: "/images/clutch-brake-pedal.png",
  },
  {
    title: "Steering Arms",
    href: "/products/steering-systems",
    description:
      "Automotive steering arm components manufactured to support robust mechanical performance.",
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

export const trustedPartners = [
  {
    name: "Tata Motors",
    logoSrc: "/partners/tata-motors.png",
    logoClassName: "scale-[1.42]",
    logoContainerClassName: "h-[4.1rem] w-[7.5rem] sm:h-[4.75rem] sm:w-[8.75rem]",
  },
  {
    name: "Lohia Corp",
    logoSrc: "/partners/lohia-corp-new.jpg",
    logoClassName: "scale-[1.08]",
    logoContainerClassName: "w-[9.75rem] sm:w-[11.5rem]",
  },
  {
    name: "Switch Mobility",
    logoSrc: "/partners/switch-mobility.jpeg",
    logoClassName: "scale-[1.1]",
    logoContainerClassName: "w-[8.75rem] sm:w-[10.5rem]",
  },
  {
    name: "Ashok Leyland",
    logoSrc: "/partners/Ashok-Leyland-Logo.jpg",
    logoClassName: "scale-[1.24]",
    logoContainerClassName: "w-[9.5rem] sm:w-[11.25rem]",
  },
  {
    name: "Ordnance Factory",
    logoSrc: "/partners/ordnance-factory.webp",
    logoClassName: "scale-[1.14]",
    logoContainerClassName: "h-[4.6rem] w-[4.6rem] sm:h-[5.35rem] sm:w-[5.35rem]",
  },
  {
    name: "ZF",
    logoSrc: "/partners/zf-logo.png",
    logoClassName: "scale-[1.1]",
    logoContainerClassName: "h-[4.6rem] w-[4.6rem] sm:h-[5.35rem] sm:w-[5.35rem]",
  },
  {
    name: "Modern Coach Factory",
    logoSrc: "/partners/modern-coach-factory.jpg",
    logoClassName: "scale-[1.12]",
    logoContainerClassName: "h-[4.6rem] w-[4.6rem] sm:h-[5.35rem] sm:w-[5.35rem]",
  },
  {
    name: "OMAX",
    logoSrc: "/partners/omax.svg",
    logoClassName: "scale-[1.14]",
    logoContainerClassName: "w-[8.75rem] sm:w-[10.25rem]",
  },
];
