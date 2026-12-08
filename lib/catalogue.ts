import type { Sector } from "@/lib/site";

// Product families, parts and photos follow the company profile (Nov 2026).
// "route" is the manufacturing route the capability deck gives for a part;
// it is left out where the documents give none.

export type Part = {
  name: string;
  imageSrc: string;
  route?: string;
};

export type ProductFamily = {
  slug: string;
  title: string;
  sector: Sector;
  summary: string;
  coverImage: string;
  parts: Part[];
};

const cv = (slug: string) => `/images/cv/${slug}.jpg`;
const defence = (slug: string) => `/images/defence/${slug}.jpg`;
const railway = (slug: string) => `/images/railway/${slug}.jpg`;

export const productFamilies: ProductFamily[] = [
  {
    slug: "machined-castings-and-forgings",
    title: "Machined Castings and Forgings",
    sector: "vehicles",
    summary:
      "Hubs, arms, forks and brackets machined from SG iron and cast-steel castings and from forgings, for heavy-duty vehicles.",
    coverImage: cv("front-hubs"),
    parts: [
      { name: "Front Hubs", imageSrc: cv("front-hubs"), route: "VTL turning, VMC drilling" },
      { name: "Steering Arms", imageSrc: cv("steering-arms"), route: "VMC machining" },
      { name: "Clutch Release Fork", imageSrc: cv("clutch-release-fork"), route: "Machined from castings" },
      { name: "Bearing Bracket", imageSrc: cv("bearing-bracket") },
      { name: "Spring Hanger Bracket", imageSrc: cv("spring-hanger-bracket") },
      { name: "Top ARB Bracket", imageSrc: cv("top-arb-bracket") },
      { name: "Engine Mounting Bracket", imageSrc: cv("engine-mounting-bracket") },
      { name: "Engine Mounting Arm", imageSrc: cv("engine-mounting-arm") },
    ],
  },
  {
    slug: "shafts-tubes-and-sheet-metal-parts",
    title: "Shafts, Tubes and Sheet-Metal Parts",
    sector: "vehicles",
    summary:
      "Steering spindles, spline-rolled shafts, pins, shift levers, steering columns and pedal assemblies for heavy-duty vehicles.",
    coverImage: cv("pedal-assemblies"),
    parts: [
      { name: "Steering Spindles", imageSrc: cv("steering-spindles"), route: "Turning, spline rolling" },
      { name: "Spline-Rolled Shafts", imageSrc: cv("spline-rolled-shafts"), route: "Spline rolling" },
      { name: "Spring and Lever Pins", imageSrc: cv("spring-and-lever-pins"), route: "Turning, hardening, grinding" },
      { name: "Cross and Shifter Shafts", imageSrc: cv("cross-and-shifter-shafts"), route: "Turning, VMC machining" },
      { name: "Gear Shift Levers", imageSrc: cv("gear-shift-levers"), route: "Machined assemblies" },
      { name: "Turning Tubes", imageSrc: cv("turning-tubes"), route: "CNC tube bending" },
      { name: "Steering Column Assemblies", imageSrc: cv("steering-column-assemblies"), route: "Welding, assembly" },
      { name: "Pedal Assemblies", imageSrc: cv("pedal-assemblies"), route: "Pressing, welding, assembly" },
      { name: "Brake and Clutch Levers", imageSrc: cv("brake-and-clutch-levers"), route: "Pressing, welding" },
    ],
  },
  {
    slug: "defence-components",
    title: "Defence Components",
    sector: "defence",
    summary:
      "Components for Indian Ordnance Factories and Hindustan Aeronautics Ltd., made to the customer's drawing.",
    coverImage: defence("support-barrel"),
    parts: [
      { name: "51 mm Mortar Bomb Body", imageSrc: defence("51-mm-mortar-bomb-body") },
      { name: "Shell Body", imageSrc: defence("shell-body") },
      { name: "Link Arm and Pivot Pin", imageSrc: defence("link-arm-and-pivot-pin") },
      { name: "Carrying Handle", imageSrc: defence("carrying-handle") },
      { name: "Flash Hider", imageSrc: defence("flash-hider") },
      { name: "Support Barrel", imageSrc: defence("support-barrel") },
      { name: "Housings", imageSrc: defence("housings") },
      { name: "Piston, Stud and Collar", imageSrc: defence("piston-stud-and-collar") },
      { name: "Piston Rod", imageSrc: defence("piston-rod") },
      { name: "Knob Regulator and Pistol Lever", imageSrc: defence("knob-regulator-and-pistol-lever") },
    ],
  },
  {
    slug: "railway-coach-components",
    title: "Railway Coach Components",
    sector: "railways",
    summary:
      "Coach interior frames and the PAPIS box for Modern Coach Factory Raebareli and Rail Coach Factory Kapurthala.",
    coverImage: railway("papis-box"),
    parts: [
      { name: "Top Partition Frame", imageSrc: railway("top-partition-frame") },
      { name: "PAPIS Box", imageSrc: railway("papis-box") },
      { name: "Ceiling Frame", imageSrc: railway("ceiling-frame") },
      { name: "Ceiling Support", imageSrc: railway("ceiling-support") },
      { name: "Grille Frame", imageSrc: railway("grille-frame") },
      { name: "Luggage Rack Frame", imageSrc: railway("luggage-rack-frame") },
      { name: "Door Cut Out", imageSrc: railway("door-cut-out") },
      { name: "Mesh Guard Frame", imageSrc: railway("mesh-guard-frame") },
    ],
  },
];

export function getProductFamily(slug: string) {
  return productFamilies.find((family) => family.slug === slug);
}

// Full range by vehicle system, from the capability deck's Product Range page.
export const productRange: Array<{ group: string; items: string[] }> = [
  {
    group: "Steering",
    items: [
      "Steering spindles",
      "Steering arms",
      "Steering columns and column assemblies",
      "Turning tubes",
      "Spline-rolled shafts",
    ],
  },
  {
    group: "Transmission",
    items: [
      "Gear shafts and gear blanks",
      "Crown wheel and pinion blanks",
      "Cross shafts and shifter shafts",
      "Gear shift levers",
      "Clutch release yokes",
      "Clutch housing parts",
      "Engine pulleys",
    ],
  },
  {
    group: "Suspension and chassis",
    items: [
      "Wheel hubs, front and rear",
      "Spring pins and king pins",
      "Lever pins",
      "Spring hanger brackets",
      "Track rollers",
      "Caster and spacer plates",
      "Engine mounting arms",
    ],
  },
  {
    group: "Pedals and body",
    items: [
      "Clutch, brake and accelerator pedal assemblies",
      "Clutch and brake levers",
      "Door hinges",
      "Brackets and welded structures",
    ],
  },
  {
    group: "General machining",
    items: [
      "Valve bodies",
      "Machined flanges",
      "Stainless steel shafts",
      "Ground and induction-hardened shafts",
      "CNC turned parts",
      "Machined parts for defence",
    ],
  },
];
