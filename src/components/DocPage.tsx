import type { ReactNode } from "react";

import { House, Tree } from "@/components/art/Props";
import { VehicleArt } from "@/components/art/VehicleArt";
import { AlertIcon, ArrowIcon, BulbIcon, MailIcon } from "@/components/icons";
import { site } from "@/lib/site";

/* Parts shared by the help pages (Support, Privacy, Press kit): the world owns the frame, the column stays calm. */

type SceneKind = "support" | "privacy" | "press" | "lost";

/** A small grass pad with toys on it, beside the page title. Decoration only. */
function Scene({ kind }: { kind: SceneKind }) {
  return (
    <div className={`scene scene--${kind}`} aria-hidden="true">
      <span className="scene__pad" />
      {kind === "support" && (
        <>
          <Tree className="scene__tree" />
          <span className="scene__car">
            <VehicleArt kind="car" color="sky" facing="E" length={2} small />
          </span>
          <span className="scene__hint">
            <BulbIcon />
          </span>
        </>
      )}
      {kind === "privacy" && (
        <>
          <House className="scene__house" />
          <span className="scene__car">
            <VehicleArt kind="car" color="cherry" facing="E" length={2} small />
          </span>
        </>
      )}
      {kind === "press" && (
        <>
          <Tree className="scene__tree" />
          <House className="scene__house" />
          <span className="scene__car">
            <VehicleArt kind="car" color="mint" facing="E" length={2} small taxiSign />
          </span>
        </>
      )}
      {kind === "lost" && (
        <>
          <Tree className="scene__tree" />
          <House className="scene__house" />
          {/* Turned back the way it came: a wrong turn. */}
          <span className="scene__car">
            <VehicleArt kind="car" color="sunflower" facing="W" length={2} small />
          </span>
        </>
      )}
    </div>
  );
}

export function PageTitle({ title, lead, meta, scene }: { title: string; lead: ReactNode; meta?: ReactNode; scene: SceneKind }) {
  return (
    <section className="doc-title" aria-labelledby="page-title">
      <div className="doc-title__text">
        <h1 id="page-title">{title}</h1>
        {meta && <p className="doc-title__meta">{meta}</p>}
        <p className="doc-title__lead">{lead}</p>
      </div>
      <Scene kind={scene} />
    </section>
  );
}

/** "On this page": wrapping pills on phones, a sticky rail on wide screens. */
export function Contents({ items }: { items: readonly { id: string; label: string }[] }) {
  return (
    <nav className="contents" aria-labelledby="contents-title">
      <h2 id="contents-title" className="contents__title">
        On this page
      </h2>
      <ol className="contents__list">
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`}>{it.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** A white panel opened by the game's blue ribbon. */
export function Panel({ id, title, children, className = "" }: { id: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`panel ${className}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="panel__ribbon">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** A menu path set as pills joined by arrows, for example Settings → Apps → Honkaroo. */
export function MenuPath({ steps, label }: { steps: readonly string[]; label: string }) {
  return (
    <ol className="menu-path" aria-label={label}>
      {steps.map((s, i) => (
        <li key={s}>
          {i > 0 && <ArrowIcon size={18} className="menu-path__arrow" />}
          <span className="menu-path__step">{s}</span>
        </li>
      ))}
    </ol>
  );
}

/** A "Heads up" note: a red round badge and a word, never color alone. */
export function Note({ title = "Heads up", children }: { title?: string; children: ReactNode }) {
  return (
    <div className="note" role="note">
      <span className="note__badge" aria-hidden="true">
        <AlertIcon size={22} />
      </span>
      <div className="note__body">
        <p className="note__title">{title}</p>
        {children}
      </div>
    </div>
  );
}

type ClosingAction = { href: string; label: string; icon: ReactNode };

/**
 * The page's close: the lawn, a sticker card with the page's one green key, and the road with the taxi.
 * The key emails us (with `subject`) unless the page gives its own `action`.
 */
export function ClosingLawn({
  title,
  text,
  subject = "Hello",
  action,
}: {
  title: string;
  text: ReactNode;
  subject?: string;
  action?: ClosingAction;
}) {
  const key: ClosingAction = action ?? {
    href: `mailto:${site.email}?subject=${encodeURIComponent(subject)}`,
    label: "Email us",
    icon: <MailIcon size={26} />,
  };
  return (
    <section className="signposts closing" aria-labelledby="closing-title">
      <div className="signposts__scene" aria-hidden="true">
        <Tree className="prop prop--tree signposts__tree signposts__tree--a" />
        <House className="prop prop--house signposts__house" />
        <Tree className="prop prop--tree signposts__tree signposts__tree--b" />
      </div>
      <div className="closing__card">
        <h2 id="closing-title" className="closing__title">
          {title}
        </h2>
        <p className="closing__text">{text}</p>
        <a className="toy-btn toy-btn--primary" href={key.href}>
          {key.icon} {key.label}
        </a>
        {!action && <p className="closing__mail">{site.email}</p>}
      </div>
      <div className="road" aria-hidden="true">
        <span className="road__taxi">
          <VehicleArt kind="car" color="mint" facing="E" length={2} taxiSign />
        </span>
      </div>
    </section>
  );
}
