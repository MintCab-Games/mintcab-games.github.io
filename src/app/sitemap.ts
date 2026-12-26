import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { home, honkaroo, support, privacy, press } = site.routes;
  return [home, honkaroo, support, privacy, press].map((path) => ({ url: new URL(path, site.url).toString() }));
}
