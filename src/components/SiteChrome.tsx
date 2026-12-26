import { VehicleArt } from "@/components/art/VehicleArt";
import { House, Tree } from "@/components/art/Props";
import { ArrowIcon } from "@/components/icons";
import { site } from "@/lib/site";

type Current = "home" | "honkaroo" | "support" | "privacy" | "press";

const MAIN_LINKS = [
  { key: "honkaroo", label: "Honkaroo", href: site.routes.honkaroo },
  { key: "support", label: "Support", href: site.routes.support },
  { key: "privacy", label: "Privacy", href: site.routes.privacy },
] as const;

export function SiteHeader({ current }: { current?: Current }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href={site.routes.home} aria-current={current === "home" ? "page" : undefined}>
          <img src="/brand/mintcab-logo.svg" alt="Mintcab Games" width={1469} height={221} />
        </a>
        <nav aria-label="Main">
          <ul className="site-nav">
            {MAIN_LINKS.map((l) => (
              <li key={l.key}>
                <a href={l.href} aria-current={l.key === current ? "page" : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

/** Town-playmat signposts: decoration around three plain links. */
export function Signposts() {
  const posts = [
    { label: "Support", href: site.routes.support },
    { label: "Press kit", href: site.routes.press },
    { label: "Privacy", href: site.routes.privacy },
  ];
  return (
    <section className="signposts" aria-labelledby="signposts-title">
      <h2 id="signposts-title" className="signposts__title">
        Need a hand?
      </h2>
      <div className="signposts__scene" aria-hidden="true">
        <Tree className="prop prop--tree signposts__tree signposts__tree--a" />
        <House className="prop prop--house signposts__house" />
        <Tree className="prop prop--tree signposts__tree signposts__tree--b" />
      </div>
      <ul className="signposts__list">
        {posts.map((p) => (
          <li key={p.label}>
            <a className="signpost" href={p.href}>
              <span className="signpost__plank">
                {p.label}
                <ArrowIcon size={20} />
              </span>
              <span className="signpost__post" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <div className="road" aria-hidden="true">
        <span className="road__taxi">
          <VehicleArt kind="car" color="mint" facing="E" length={2} taxiSign />
        </span>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <a className="site-footer__brand" href={site.routes.home}>
          <img src="/brand/mintcab-logo.svg" alt="Mintcab Games" width={1469} height={221} />
        </a>
        <nav aria-label="Footer">
          <ul className="footer-nav">
            <li>
              <a href={site.routes.honkaroo}>Honkaroo</a>
            </li>
            <li>
              <a href={site.routes.support}>Support</a>
            </li>
            <li>
              <a href={site.routes.press}>Press kit</a>
            </li>
            <li>
              <a href={site.routes.privacy}>Privacy</a>
            </li>
          </ul>
        </nav>
        <p className="site-footer__mail">
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
      <div className="site-footer__fine">
        <p>This site uses no cookies and no trackers.</p>
        <p>
          © {year} Mintcab Games. Google Play is a trademark of Google LLC.
        </p>
      </div>
    </footer>
  );
}
