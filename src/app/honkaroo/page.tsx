import type { Metadata } from "next";

import { HeroGame } from "@/components/HeroGame";
import { Beats, Screens } from "@/components/HonkarooSections";
import { ClockIcon } from "@/components/icons";
import { SiteFooter, SiteHeader, Signposts } from "@/components/SiteChrome";
import { share } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Honkaroo: a cozy traffic-jam puzzle",
  description:
    "Tap cars out of the jam in Honkaroo, a cozy traffic puzzle for Android by Mintcab Games. Coming soon to Google Play. Play a real level right here in your browser.",
  alternates: { canonical: site.routes.honkaroo },
  ...share("honkaroo", {
    title: "Honkaroo: a cozy traffic-jam puzzle",
    description: "A cozy traffic puzzle for Android. Coming soon to Google Play. Play a real level in your browser.",
    path: site.routes.honkaroo,
  }),
};

export default function HonkarooPage() {
  return (
    <>
      <SiteHeader current="honkaroo" />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title" className="hero__title">
            <img src="/brand/honkaroo-wordmark.svg" alt="Honkaroo" width={763} height={177} />
          </h1>
          <p className="hero__sub">A cozy traffic-jam puzzle for Android</p>
          <HeroGame />
          <p className="soon-tag">
            <span className="soon-tag__dot">
              <ClockIcon size={18} />
            </span>
            Coming soon to Google Play
          </p>
        </section>
        <Beats />
        <Screens />
        <Signposts />
      </main>
      <SiteFooter />
    </>
  );
}
