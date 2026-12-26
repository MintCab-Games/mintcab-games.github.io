import type { Metadata } from "next";

import { ClosingLawn, PageTitle } from "@/components/DocPage";
import { HomeIcon } from "@/components/icons";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { site } from "@/lib/site";

// Exported as out/404.html, which GitHub Pages serves for any address that isn't on the site.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageTitle
          scene="lost"
          title="Page not found"
          lead="Wrong turn! This road doesn’t go anywhere. The page may have moved, or the address may have a typo."
        />
        <ClosingLawn
          title="Back on the road"
          text={
            <>
              Start again from the home page, or go straight to <a href={site.routes.honkaroo}>Honkaroo</a>,{" "}
              <a href={site.routes.support}>Support</a> or the <a href={site.routes.press}>Press kit</a>.
            </>
          }
          action={{ href: site.routes.home, label: "Back home", icon: <HomeIcon size={26} /> }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
