import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

export const dynamic = "force-static";

/** Everything may be crawled; the sitemap lists the five pages. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
