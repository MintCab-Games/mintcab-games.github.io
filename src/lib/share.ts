import type { Metadata } from "next";

import { site } from "@/lib/site";

/**
 * Link previews (Open Graph and the large Twitter card). Each image is 1200x630, composed from the site's
 * real assets: the logos, the sticker toys and real screenshots from the game.
 */
const IMAGES = {
  studio: {
    url: "/og/mintcab-games.png",
    width: 1200,
    height: 630,
    alt: "The Mintcab Games logo on a grass lawn, with trees, a house and a taxi on a little road.",
  },
  honkaroo: {
    url: "/og/honkaroo.png",
    width: 1200,
    height: 630,
    alt: "Honkaroo, a cozy traffic-jam puzzle for Android, beside two real screenshots from the game.",
  },
} as const;

/**
 * A page's whole share block. Next.js replaces a parent's `openGraph` rather than merging it,
 * so every page states all of it.
 */
export function share(image: keyof typeof IMAGES, { title, description, path }: { title: string; description: string; path: string }): Pick<Metadata, "openGraph" | "twitter"> {
  const img = IMAGES[image];
  return {
    openGraph: { siteName: site.name, type: "website", locale: "en", url: path, title, description, images: [img] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: img.url, alt: img.alt }] },
  };
}
