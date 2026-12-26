import type { ReactNode } from "react";

import { StaticBoard } from "@/components/art/Board";
import { ScrollRow } from "@/components/ScrollRow";
import { BulbIcon, BumpIcon, MapIcon, OfflineIcon, PlayIcon } from "@/components/icons";
import type { Vehicle } from "@/game/level";

/* ---------- three beats, each with a still board ---------- */

const TAP_ART: Vehicle[] = [
  { id: "a", x: 2, y: 1, facing: "E", length: 2, kind: "car", color: "cherry" },
  { id: "b", x: 0, y: 0, facing: "N", length: 2, kind: "car", color: "sky" },
  { id: "c", x: 1, y: 2, facing: "W", length: 2, kind: "van", color: "sunflower" },
];

const BUMP_ART: Vehicle[] = [
  { id: "a", x: 1, y: 1, facing: "E", length: 2, kind: "car", color: "mint" },
  { id: "b", x: 2, y: 2, facing: "S", length: 2, kind: "car", color: "cobalt" },
  { id: "c", x: 3, y: 0, facing: "N", length: 2, kind: "car", color: "sunflower" },
];

const HINT_ART: Vehicle[] = [
  { id: "a", x: 1, y: 0, facing: "N", length: 2, kind: "car", color: "orchid" },
  { id: "b", x: 0, y: 2, facing: "W", length: 2, kind: "car", color: "tangerine" },
  { id: "c", x: 2, y: 2, facing: "S", length: 2, kind: "car", color: "snow" },
];

function TapArt() {
  return (
    <StaticBoard cols={4} rows={3} vehicles={TAP_ART} shifts={{ a: { dx: 1.35 } }} className="beat-board">
      <span className="puff puff--still" style={{ left: "54%", top: "50%" }} />
      <span className="puff puff--still" style={{ left: "47%", top: "45%" }} />
      <span className="puff puff--still" style={{ left: "42%", top: "53%" }} />
      <span className="caption caption--exit caption--still" style={{ left: "86%", top: "18%" }}>
        Beep beep!
      </span>
    </StaticBoard>
  );
}

function BumpArt() {
  return (
    <div className="beat-art__stack">
      <StaticBoard cols={4} rows={3} vehicles={BUMP_ART} shifts={{ a: { dx: 0.1 } }} className="beat-board beat-board--bump">
        <span className="wobble-marks" style={{ left: "51%", top: "50%" }} />
        <span className="caption caption--bump caption--still" style={{ left: "52%", top: "16%" }}>
          Meep!
        </span>
      </StaticBoard>
      <span className="pill pill--bumps beat-art__pill">
        <BumpIcon size={24} /> 1
      </span>
    </div>
  );
}

function HintArt() {
  return (
    <div className="beat-art__stack">
      <StaticBoard cols={3} rows={3} vehicles={HINT_ART} className="beat-board beat-board--hint">
        <span className="hint-ring" style={{ left: "50%", top: "33.3%" }} />
      </StaticBoard>
      <span className="hint-btn" aria-hidden="true">
        <BulbIcon size={44} />
        <span className="hint-btn__badge">
          <PlayIcon size={14} />
        </span>
      </span>
    </div>
  );
}

function Beat({ id, title, art, flip, children }: { id: string; title: string; art: ReactNode; flip?: boolean; children: ReactNode }) {
  return (
    <section className={`beat${flip ? " beat--flip" : ""}`} aria-labelledby={id}>
      <div className="beat__art" aria-hidden="true">
        {art}
      </div>
      <div className="beat__panel">
        <h2 id={id} className="beat__ribbon">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

const WORLDS = [
  { name: "Toy Town", color: "#8BD17C" },
  { name: "Beach Boulevard", color: "#FFE7B8" },
  { name: "Downtown", color: "#B8C4D6" },
  { name: "Snow Village", color: "#EEF5FB" },
  { name: "Desert Oasis", color: "#D9774B" },
  { name: "Night City", color: "#1E2236" },
];

export function Beats() {
  return (
    <div className="beats">
      <Beat id="beat-tap" title="Tap a car, clear the jam" art={<TapArt />}>
        <p>Every car drives the way it faces. Tap one with a clear road ahead and off it zooms. Get every car off the board to clear the level.</p>
      </Beat>
      <Beat id="beat-bump" title="Meep! Bumps are okay" art={<BumpArt />} flip>
        <p>
          Tap a car that&rsquo;s blocked and it bumps, meeps and rolls back to its spot. There&rsquo;s no timer, so take your time. Hard levels
          do set a bump limit, so look before you tap.
        </p>
      </Beat>
      <Beat id="beat-ads" title="Fair ads, never mid-level" art={<HintArt />}>
        <p>Want an extra hint? Watch a short video, only if you want to. Other ads only appear between levels, never during one.</p>
        <ul className="chips">
          <li className="chip">
            <OfflineIcon size={22} /> Plays offline
          </li>
          <li className="chip">
            <MapIcon size={22} /> A new world every 20 levels
            <span className="worlds" aria-hidden="true">
              {WORLDS.map((w) => (
                <span key={w.name} className="worlds__dot" style={{ background: w.color }} title={w.name} />
              ))}
            </span>
            <span className="sr-only">: {WORLDS.map((w) => w.name).join(", ")}</span>
          </li>
        </ul>
      </Beat>
    </div>
  );
}

/* ---------- real screenshots ---------- */

const SHOTS = [
  {
    file: "honkaroo-toy-town-level-4",
    alt: "Honkaroo level 4 in Toy Town: cars and a bus on a six by six board, with houses and trees on the lawn around it.",
    caption: "Toy Town, level 4: the one you can play above.",
  },
  {
    file: "honkaroo-snow-village-level-80",
    alt: "Honkaroo level 80 in Snow Village, a hard level: a busy board, with a bump counter showing 1 of 3.",
    caption: "Snow Village, level 80. Hard levels have a bump limit.",
  },
  {
    file: "honkaroo-perfect",
    alt: "The win popup after level 4: Perfect! with three gold stars and a Next button.",
    caption: "Perfect! Three stars for no bumps.",
  },
];

export function Screens() {
  return (
    <section className="screens" aria-labelledby="screens-title">
      <h2 id="screens-title" className="screens__title">
        Real screens from the game
      </h2>
      <p className="screens__intro">Straight from a phone.</p>
      <ScrollRow className="screens__row" label="Screenshots">
        {SHOTS.map((s) => (
          <figure key={s.file} className="phone">
            <div className="phone__frame">
              <img
                src={`/screenshots/${s.file}-480.jpg`}
                srcSet={`/screenshots/${s.file}-480.jpg 480w, /screenshots/${s.file}-720.jpg 720w`}
                sizes="(min-width: 900px) 260px, 64vw"
                width={720}
                height={1600}
                alt={s.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>{s.caption}</figcaption>
          </figure>
        ))}
      </ScrollRow>
    </section>
  );
}
