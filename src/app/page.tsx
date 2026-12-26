import type { Metadata } from "next";

import { StaticBoard } from "@/components/art/Board";
import { House, Tree } from "@/components/art/Props";
import { ArrowIcon, ClockIcon } from "@/components/icons";
import { SiteFooter, SiteHeader, Signposts } from "@/components/SiteChrome";
import { LEVEL_4 } from "@/game/level";
import { share } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Mintcab Games: cozy puzzle games" },
  alternates: { canonical: site.routes.home },
  ...share("studio", {
    title: "Mintcab Games: cozy puzzle games",
    description: "Mintcab Games makes cozy, carefully made puzzle games. Our first game, Honkaroo, is coming soon to Android.",
    path: site.routes.home,
  }),
};

export default function StudioHome() {
  return (
    <>
      <SiteHeader current="home" />
      <main id="main">
        <section className="studio-hero" aria-labelledby="studio-title">
          <h1 id="studio-title" className="studio-hero__title">
            <img src="/brand/mintcab-logo-stacked.svg" alt="Mintcab Games" width={1229} height={470} />
          </h1>
          <p className="studio-hero__line">Mintcab Games makes cozy, carefully made puzzle games.</p>
        </section>

        <section className="studio-lawn" aria-labelledby="card-title">
          <div className="props props--studio-left" aria-hidden="true">
            <House className="prop prop--house" />
            <Tree className="prop prop--tree" />
          </div>
          <article className="game-card">
            <h2 id="card-title" className="game-card__title">
              <img src="/brand/honkaroo-wordmark.svg" alt="Honkaroo" width={763} height={177} />
            </h2>
            <p className="game-card__line">Our first game: a cozy traffic-jam puzzle for Android.</p>
            <p className="soon-tag soon-tag--card">
              <span className="soon-tag__dot">
                <ClockIcon size={18} />
              </span>
              Coming soon to Google Play
            </p>
            <a className="toy-btn toy-btn--primary game-card__cta" href={site.routes.honkaroo}>
              See Honkaroo <ArrowIcon size={24} />
            </a>
            <div className="game-card__board" aria-hidden="true">
              <StaticBoard cols={LEVEL_4.cols} rows={LEVEL_4.rows} vehicles={LEVEL_4.vehicles} />
            </div>
          </article>
          <div className="props props--studio-right" aria-hidden="true">
            <Tree className="prop prop--tree" />
            <House className="prop prop--house" />
          </div>
        </section>

        <Signposts />
      </main>
      <SiteFooter />
    </>
  );
}
