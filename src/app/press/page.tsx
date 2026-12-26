import type { Metadata } from "next";

import { ClosingLawn, PageTitle, Panel } from "@/components/DocPage";
import { BulbLineIcon, BumpIcon, DownloadIcon, GearIcon, MapIcon, OfflineIcon, PlayIcon } from "@/components/icons";
import { ScrollRow } from "@/components/ScrollRow";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { share } from "@/lib/share";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Press kit",
  description: "Honkaroo press kit: fact sheet, description, logos as SVG and PNG, real screenshots, and the press contact for Mintcab Games.",
  alternates: { canonical: site.routes.press },
  ...share("honkaroo", { title: "Honkaroo press kit", description: "Honkaroo press kit: fact sheet, description, logos as SVG and PNG, real screenshots, and the press contact for Mintcab Games.", path: site.routes.press }),
};

const SHORT_DESCRIPTION =
  "Honkaroo is a cozy traffic-jam puzzle for Android. Every car drives the way it faces: tap one with a clear road ahead and off it goes. Clear the board, earn stars, and travel through six little worlds, from Toy Town to Night City.";

const FEATURES = [
  { icon: PlayIcon, title: "Tap a car, clear the jam", text: "Every car drives the way it faces." },
  { icon: BumpIcon, title: "Bumps are okay", text: "A blocked car meeps and rolls back to its spot. No timers; hard levels set a bump limit." },
  { icon: BulbLineIcon, title: "Fair ads", text: "A short video for an extra hint, only if you want one. Other ads only appear between levels, never during one." },
  { icon: OfflineIcon, title: "Plays offline", text: "No connection needed to play." },
  { icon: MapIcon, title: "A new world every 20 levels", text: "Toy Town, Beach Boulevard, Downtown, Snow Village, Desert Oasis and Night City." },
  { icon: GearIcon, title: "Settings for every player", text: "Switches for car arrows, colorblind symbols and reduced motion." },
] as const;

const LOGOS = [
  {
    name: "Honkaroo wordmark",
    preview: "/brand/honkaroo-wordmark.svg",
    ground: "rim",
    files: [
      { label: "SVG", href: "/brand/honkaroo-wordmark.svg", as: "honkaroo-wordmark.svg" },
      { label: "PNG, 2048 px", href: "/press/honkaroo-wordmark.png", as: "honkaroo-wordmark.png" },
    ],
  },
  {
    name: "Mintcab Games logo",
    preview: "/brand/mintcab-logo.svg",
    ground: "rim",
    files: [
      { label: "SVG", href: "/brand/mintcab-logo.svg", as: "mintcab-games-logo.svg" },
      { label: "PNG, 2400 px", href: "/press/mintcab-games-logo.png", as: "mintcab-games-logo.png" },
    ],
  },
  {
    name: "Mintcab Games logo, stacked",
    preview: "/brand/mintcab-logo-stacked.svg",
    ground: "grass",
    files: [
      { label: "SVG", href: "/brand/mintcab-logo-stacked.svg", as: "mintcab-games-logo-stacked.svg" },
      { label: "PNG, 2000 px", href: "/press/mintcab-games-logo-stacked.png", as: "mintcab-games-logo-stacked.png" },
    ],
  },
  {
    name: "Mintcab Games icon",
    preview: "/brand/mintcab-icon.svg",
    ground: "grass",
    files: [
      { label: "SVG", href: "/brand/mintcab-icon.svg", as: "mintcab-games-icon.svg" },
      { label: "PNG, 1024 px", href: "/press/mintcab-games-icon.png", as: "mintcab-games-icon.png" },
    ],
  },
] as const;

const SHOTS = [
  { file: "honkaroo-toy-town-level-4", as: "honkaroo-toy-town-level-4.jpg", caption: "Toy Town, level 4", alt: "Honkaroo level 4 in Toy Town: cars and a bus on a six by six board, with houses and trees around it." },
  { file: "honkaroo-snow-village-level-80", as: "honkaroo-snow-village-level-80.jpg", caption: "Snow Village, level 80", alt: "Honkaroo level 80 in Snow Village, a hard level with a bump counter showing 1 of 3." },
  { file: "honkaroo-perfect", as: "honkaroo-perfect.jpg", caption: "The win popup: Perfect!", alt: "The win popup after level 4: Perfect! with three gold stars and a Next button." },
] as const;

export default function PressPage() {
  const mail = `mailto:${site.email}?subject=${encodeURIComponent("Honkaroo press")}`;
  const gameUrl = new URL(site.routes.honkaroo, site.url);
  return (
    <>
      <SiteHeader current="press" />
      <main id="main">
        <PageTitle
          scene="press"
          title="Press kit"
          lead={
            <>
              Everything you need to write about Honkaroo, in one place. Questions? Write to <a href={mail}>{site.email}</a>.
            </>
          }
        />

        <div className="press">
          <div className="press__pair">
            <Panel id="facts" title="Fact sheet">
              <dl className="factsheet">
                <dt>Game</dt>
                <dd>{site.game.name}</dd>
                <dt>Genre</dt>
                <dd>Cozy traffic-jam puzzle</dd>
                <dt>Platform</dt>
                <dd>Android</dd>
                <dt>Release</dt>
                <dd>Coming soon to Google Play</dd>
                <dt>Price</dt>
                <dd>Free, with ads</dd>
                <dt>Developer</dt>
                <dd>{site.publisher.name}</dd>
                <dt>Website</dt>
                <dd>
                  <a href={site.routes.honkaroo}>
                    {gameUrl.host}
                    <wbr />
                    {gameUrl.pathname}
                  </a>
                </dd>
                <dt>Press contact</dt>
                <dd>
                  <a href={mail}>{site.email}</a>
                </dd>
              </dl>
            </Panel>

            <Panel id="about" title="About Honkaroo">
              <div className="prose">
                <p>{SHORT_DESCRIPTION}</p>
              </div>
              <ul className="feature-list">
                {FEATURES.map(({ icon: Icon, title, text }) => (
                  <li key={title}>
                    <span className="feature-list__icon" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <span>
                      <strong>{title}.</strong> {text}
                    </span>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          <section className="press__block" aria-labelledby="logos-title">
            <h2 id="logos-title" className="press__ribbon">
              Logos
            </h2>
            <p className="press__note">SVG for print and the web, PNG with a transparent background. Please don&rsquo;t change the logos.</p>
            <ul className="assets">
              {LOGOS.map((l) => (
                <li key={l.name} className="asset">
                  <div className={`asset__view asset__view--${l.ground}`}>
                    <img src={l.preview} alt="" loading="lazy" decoding="async" />
                  </div>
                  <h3 className="asset__name">{l.name}</h3>
                  <ul className="asset__files">
                    {l.files.map((f) => (
                      <li key={f.label}>
                        <a className="dl-pill" href={f.href} download={f.as}>
                          <DownloadIcon size={20} />
                          {f.label}
                          <span className="sr-only">, {l.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section className="press__block" aria-labelledby="shots-title">
            <h2 id="shots-title" className="press__ribbon">
              Screenshots
            </h2>
            <p className="press__note">Real screens from the game, captured on a phone. JPG, 720 by 1600 pixels.</p>
            <ScrollRow className="screens__row press__shots" label="Screenshots">
              {SHOTS.map((s) => (
                <figure key={s.file} className="phone">
                  <div className="phone__frame">
                    <img
                      src={`/screenshots/${s.file}-480.jpg`}
                      srcSet={`/screenshots/${s.file}-480.jpg 480w, /screenshots/${s.file}-720.jpg 720w`}
                      sizes="(min-width: 900px) 240px, 60vw"
                      width={720}
                      height={1600}
                      alt={s.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption>
                    {s.caption}
                    <a className="dl-pill" href={`/screenshots/${s.file}-720.jpg`} download={s.as}>
                      <DownloadIcon size={20} />
                      JPG
                      <span className="sr-only">, {s.caption}</span>
                    </a>
                  </figcaption>
                </figure>
              ))}
            </ScrollRow>
          </section>

          <Panel id="studio" title="About Mintcab Games" className="press__studio">
            <div className="prose">
              <p>
                {site.publisher.name} makes cozy, carefully made puzzle games. Honkaroo is its first game.
              </p>
              <p>You&rsquo;re welcome to use these logos and screenshots in articles, videos and reviews about Honkaroo.</p>
            </div>
          </Panel>
        </div>

        <ClosingLawn title="Writing about Honkaroo?" subject="Honkaroo press" text="We’re happy to answer questions or send anything that’s missing here." />
      </main>
      <SiteFooter />
    </>
  );
}
