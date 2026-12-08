import type { NextConfig } from "next";

// Old product URLs from the previous site, sent to the nearest new page.
const familyMoves: Record<string, string> = {
  "steering-systems": "/products/shafts-tubes-and-sheet-metal-parts",
  "lever-and-pedal-systems": "/products/shafts-tubes-and-sheet-metal-parts",
  "clutch-housings-and-actuation": "/products/shafts-tubes-and-sheet-metal-parts",
  "hubs-pulleys-and-support-parts": "/products/machined-castings-and-forgings",
  "crown-wheels-and-gears": "/products",
  "cnc-machined-components": "/products",
};

const current = [
  "machined-castings-and-forgings",
  "shafts-tubes-and-sheet-metal-parts",
  "defence-components",
  "railway-coach-components",
];

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      ...Object.entries(familyMoves).flatMap(([slug, destination]) => [
        { source: `/products/${slug}`, destination, permanent: true },
        { source: `/products/${slug}/:part`, destination, permanent: true },
      ]),
      ...current.map((slug) => ({
        source: `/products/${slug}/:part`,
        destination: `/products/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
