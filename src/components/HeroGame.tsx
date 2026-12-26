"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

import { BoardMarks, boardStyle, vehicleBoxStyle } from "@/components/art/Board";
import { House, Tree } from "@/components/art/Props";
import { VehicleArt } from "@/components/art/VehicleArt";
import { BumpIcon, ClockIcon, PlayIcon, RestartIcon, StarIcon } from "@/components/icons";
import { LEVEL_4, STEP, boxOf, cellsOf, starsFor, tryMove, verdictFor, type Facing, type Vehicle } from "@/game/level";
import { CAR_BASE, CAR_NAME } from "@/lib/color";

const LEVEL = LEVEL_4;
const BY_ID = new Map(LEVEL.vehicles.map((v) => [v.id, v]));
const ALL_IDS = LEVEL.vehicles.map((v) => v.id);
/** Top to bottom, then left to right: where keyboard focus lands first. */
const READING_ORDER = [...LEVEL.vehicles]
  .sort((a, b) => boxOf(a).top - boxOf(b).top || boxOf(a).left - boxOf(b).left)
  .map((v) => v.id);

/** tokens.json `motion`, in milliseconds. */
const T = { rev: 50, exit: 350, bumpOut: 120, bumpBack: 180, wobble: 240, popIn: 250, starGap: 150 };
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_IN_CUBIC = "cubic-bezier(0.32, 0, 0.67, 0)";
const EASE_OUT_BACK = "cubic-bezier(0.34, 1.56, 0.64, 1)";
const EXIT_WORDS = ["Beep beep!", "Nice!", "Zoom!", "Off it goes!", "Toot toot!"];
const WAY: Record<Facing, string> = { N: "up", E: "right", S: "down", W: "left" };
const ARROWS: Record<string, readonly [number, number]> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };

const nameOf = (v: Vehicle) => `${CAR_NAME[v.color]} ${v.kind}`;
const labelOf = (v: Vehicle) => {
  const n = nameOf(v);
  return `${n[0].toUpperCase()}${n.slice(1)}, facing ${WAY[v.facing]}`;
};
const centerOf = (v: Vehicle) => {
  const b = boxOf(v);
  return [b.left + b.width / 2, b.top + b.height / 2] as const;
};
const pct = (n: number, of: number) => Math.min(92, Math.max(8, (n / of) * 100));

type Phase = "idle" | "playing" | "won";
interface Caption { key: number; text: string; x: number; y: number; tone: "bump" | "exit" }
interface Puff { key: number; x: number; y: number; delay: number }

function freshGame() {
  return { remaining: new Set(ALL_IDS), leaving: new Set<string>(), bumps: 0, exits: 0, active: READING_ORDER[0] };
}

/**
 * Win confetti in the car colours (STYLE_GUIDE 10). It falls once, about 2 s, and is gone; with reduced motion
 * it is a short burst of fewer pieces that fades in place.
 */
const CONFETTI_COLORS = (["cherry", "tangerine", "sunflower", "mint", "sky", "cobalt", "orchid"] as const).map((c) => CAR_BASE[c]);
function Confetti({ reduced }: { reduced: boolean }) {
  const pieces = useMemo(() => {
    const n = reduced ? 14 : 34;
    return Array.from({ length: n }, (_, i) => ({
      key: i,
      style: {
        "--cx": `${(((i * 37) % 100) + Math.random() * 6).toFixed(1)}%`,
        "--cy": reduced ? `${(10 + Math.random() * 80).toFixed(1)}%` : "-6%",
        "--drift": `${(Math.random() * 60 - 30).toFixed(0)}px`,
        "--spin": `${(Math.random() * 720 - 360).toFixed(0)}deg`,
        "--tilt": `${(Math.random() * 180).toFixed(0)}deg`,
        "--delay": `${(reduced ? 0 : Math.random() * 380).toFixed(0)}ms`,
        "--dur": `${(reduced ? 600 : 1500 + Math.random() * 700).toFixed(0)}ms`,
        background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      } as CSSProperties,
      round: i % 5 === 0,
    }));
  }, [reduced]);
  return (
    <div className={`confetti${reduced ? " confetti--burst" : ""}`} aria-hidden="true">
      {pieces.map((p) => (
        <span key={p.key} className={`confetti__bit${p.round ? " confetti__bit--round" : ""}`} style={p.style} />
      ))}
    </div>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function HeroGame() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  const game = useRef(freshGame());
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [puffs, setPuffs] = useState<Puff[]>([]);
  const [message, setMessage] = useState("");
  const reduced = usePrefersReducedMotion();

  const nodes = useRef(new Map<string, HTMLElement>());
  const refFns = useRef(new Map<string, (el: HTMLElement | null) => void>());
  const gridRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const winRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const seq = useRef(0);
  const focusAfterRender = useRef<string | null>(null);
  const tapAfterStart = useRef<string | null>(null);

  const nodeRef = (id: string) => {
    let fn = refFns.current.get(id);
    if (!fn) {
      fn = (el) => (el ? nodes.current.set(id, el) : nodes.current.delete(id));
      refFns.current.set(id, fn);
    }
    return fn;
  };

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const announce = useCallback((text: string) => {
    seq.current += 1;
    // A trailing no-break space that alternates makes a repeated message ("Meep!") count as new.
    setMessage(seq.current % 2 ? text : `${text}\u00a0`);
  }, []);

  const cellPx = () => (gridRef.current?.clientWidth ?? 300) / LEVEL.cols;

  const addCaption = useCallback(
    (text: string, x: number, y: number, tone: Caption["tone"]) => {
      const key = ++seq.current;
      setCaptions((c) => [...c, { key, text, x, y, tone }]);
      later(() => setCaptions((c) => c.filter((k) => k.key !== key)), 950);
    },
    [later],
  );

  const addPuffs = useCallback(
    (v: Vehicle) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const [dx, dy] = STEP[v.facing];
      const [bx, by] = cellsOf(v)[v.length - 1];
      const base = ++seq.current;
      const list = [0, 1, 2].map((i) => ({
        key: base * 10 + i,
        x: ((bx + 0.5 - dx * (0.55 + i * 0.22) + (dy ? (i - 1) * 0.18 : 0)) / LEVEL.cols) * 100,
        y: ((by + 0.5 - dy * (0.55 + i * 0.22) + (dx ? (i - 1) * 0.18 : 0)) / LEVEL.rows) * 100,
        delay: i * 60,
      }));
      setPuffs((p) => [...p, ...list]);
      later(() => setPuffs((p) => p.filter((q) => !list.some((l) => l.key === q.key))), 800);
    },
    [later],
  );

  /** Tap squash, a short pull-back ("rev"), then an ease-in drive off the board (STYLE_GUIDE 10). */
  const animateExit = (el: HTMLElement, v: Vehicle, cells: number) => {
    const c = cellPx();
    const [dx, dy] = STEP[v.facing];
    const rev = 0.12 * c;
    const dist = cells * c;
    el.getAnimations().forEach((a) => a.cancel());
    return el.animate(
      [
        { transform: "translate(0px, 0px) scale(1)", opacity: 1, easing: EASE_OUT },
        { transform: `translate(${-dx * rev}px, ${-dy * rev}px) scale(0.95)`, opacity: 1, offset: 0.12, easing: EASE_IN_CUBIC },
        { transform: `translate(${dx * dist}px, ${dy * dist}px) scale(1)`, opacity: 1, offset: 0.9 },
        { transform: `translate(${dx * dist * 1.06}px, ${dy * dist * 1.06}px) scale(1)`, opacity: 0 },
      ],
      { duration: T.rev + T.exit + 30, fill: "forwards" },
    );
  };

  /** Roll up to the blocker, both wobble ±3° twice (not with reduced motion), roll back with a little overshoot. */
  const animateBump = (el: HTMLElement, blocker: HTMLElement | undefined, v: Vehicle, freeCells: number) => {
    const c = cellPx();
    const [dx, dy] = STEP[v.facing];
    const n = (freeCells + 0.14) * c;
    const wob = reduced ? 0 : T.wobble;
    const total = T.bumpOut + wob + T.bumpBack;
    const o1 = T.bumpOut / total;
    const o2 = (T.bumpOut + wob) / total;
    const at = `translate(${dx * n}px, ${dy * n}px)`;
    const frames: Keyframe[] = [
      { transform: "translate(0px, 0px) rotate(0deg)", easing: EASE_OUT },
      { transform: `${at} rotate(0deg)`, offset: o1, easing: wob ? "linear" : EASE_OUT_BACK },
    ];
    if (wob) {
      frames.push(
        { transform: `${at} rotate(3deg)`, offset: o1 + (o2 - o1) * 0.25 },
        { transform: `${at} rotate(-3deg)`, offset: o1 + (o2 - o1) * 0.5 },
        { transform: `${at} rotate(3deg)`, offset: o1 + (o2 - o1) * 0.75 },
        { transform: `${at} rotate(0deg)`, offset: o2, easing: EASE_OUT_BACK },
      );
    }
    frames.push({ transform: "translate(0px, 0px) rotate(0deg)" });
    el.getAnimations().forEach((a) => a.cancel());
    el.animate(frames, { duration: total });
    if (wob && blocker) {
      blocker.getAnimations().forEach((a) => a.cancel());
      blocker.animate(
        ["0deg", "-3deg", "3deg", "-3deg", "3deg", "0deg"].map((r) => ({ transform: `rotate(${r})` })),
        { duration: wob, delay: T.bumpOut },
      );
    }
  };

  const nearestTo = (fromId: string) => {
    const [fx, fy] = centerOf(BY_ID.get(fromId)!);
    let best: string | null = null;
    let bestD = Infinity;
    for (const id of game.current.remaining) {
      if (id === fromId) continue;
      const [x, y] = centerOf(BY_ID.get(id)!);
      const d = Math.hypot(x - fx, y - fy);
      if (d < bestD) [best, bestD] = [id, d];
    }
    return best;
  };

  const tap = (id: string) => {
    const g = game.current;
    if (!g.remaining.has(id)) return; // already leaving: taps are never blocked, they just do nothing
    const v = BY_ID.get(id)!;
    const el = nodes.current.get(id);
    const move = tryMove(LEVEL, g.remaining, id);
    const [dx, dy] = STEP[v.facing];

    if (move.kind === "exit") {
      g.remaining.delete(id);
      g.leaving.add(id);
      g.exits += 1;
      const hadFocus = el != null && document.activeElement === el;
      if (g.active === id || hadFocus) {
        const next = nearestTo(id);
        if (next) {
          g.active = next;
          if (hadFocus) nodes.current.get(next)?.focus();
        } else if (hadFocus) {
          boardRef.current?.focus();
        }
      }
      const left = g.remaining.size;
      announce(left ? `The ${nameOf(v)} drove out. ${left} to go.` : `The ${nameOf(v)} drove out. The board is clear!`);
      const edgeX = v.x + 0.5 + dx * (move.cellsToEdge + 0.5);
      const edgeY = v.y + 0.5 + dy * (move.cellsToEdge + 0.5);
      addCaption(EXIT_WORDS[(g.exits - 1) % EXIT_WORDS.length], pct(edgeX, LEVEL.cols), pct(edgeY, LEVEL.rows), "exit");
      addPuffs(v);
      rerender();
      const done = () => {
        g.leaving.delete(id);
        rerender();
      };
      if (el) animateExit(el, v, move.cellsToEdge + v.length + 2).finished.then(done, done);
      else done();
      if (left === 0) later(() => setPhase("won"), T.rev + T.exit + 180);
      return;
    }

    g.bumps += 1;
    const blocker = BY_ID.get(move.blockerId)!;
    announce(`Meep! The ${nameOf(v)} is blocked by the ${nameOf(blocker)}.`);
    const hitX = v.x + 0.5 + dx * (move.freeCells + 0.5);
    const hitY = v.y + 0.5 + dy * (move.freeCells + 0.5);
    addCaption("Meep!", pct(hitX, LEVEL.cols), pct(hitY - 0.45, LEVEL.rows), "bump");
    if (el) animateBump(el, nodes.current.get(move.blockerId), v, move.freeCells);
    rerender();
  };

  const reset = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    nodes.current.forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
    game.current = freshGame();
    setCaptions([]);
    setPuffs([]);
  };

  const start = (firstTap?: string) => {
    reset();
    focusAfterRender.current = firstTap ? null : READING_ORDER[0];
    tapAfterStart.current = firstTap ?? null;
    setPhase("playing");
    announce("Level 4. Tap a car to drive it out the way it faces. A blocked car bumps and rolls back.");
  };

  const playAgain = () => {
    reset();
    focusAfterRender.current = READING_ORDER[0];
    setPhase("playing");
    announce("Level 4 again. Good luck!");
  };

  const restart = () => {
    reset();
    setPhase("playing");
    rerender();
    announce("Level 4 restarted.");
  };

  const onKey = (e: KeyboardEvent, id: string) => {
    const d = ARROWS[e.key];
    if (!d) return;
    e.preventDefault();
    const [cx, cy] = centerOf(BY_ID.get(id)!);
    let best: string | null = null;
    let bestScore = Infinity;
    for (const other of game.current.remaining) {
      if (other === id) continue;
      const [ox, oy] = centerOf(BY_ID.get(other)!);
      const along = (ox - cx) * d[0] + (oy - cy) * d[1];
      if (along <= 0.01) continue;
      const across = Math.abs((ox - cx) * d[1]) + Math.abs((oy - cy) * d[0]);
      const score = along + across * 2;
      if (score < bestScore) [best, bestScore] = [other, score];
    }
    if (best) {
      game.current.active = best;
      rerender();
      nodes.current.get(best)?.focus();
    }
  };

  // After the board turns live: focus the first car, or play the tap that started the level.
  useEffect(() => {
    if (phase === "playing") {
      const f = focusAfterRender.current;
      focusAfterRender.current = null;
      if (f) nodes.current.get(f)?.focus();
      const t = tapAfterStart.current;
      tapAfterStart.current = null;
      if (t) tap(t);
    }
    if (phase === "won") winRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // Idle: one car drives out and pops back into its spot, once, finishing in about 2 s (under WCAG 2.2.2's 5 s).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => {
      const v = BY_ID.get("red-top")!;
      const el = nodes.current.get(v.id);
      if (!el || !el.classList.contains("vehicle--idle")) return;
      addPuffs(v);
      const drive = animateExit(el, v, v.length + 2);
      drive.finished
        .then(() => {
          window.setTimeout(() => {
            if (!el.isConnected || !el.classList.contains("vehicle--idle")) return;
            el.animate([{ transform: "scale(0.6)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: T.popIn, easing: EASE_OUT_BACK });
            drive.cancel();
          }, 380);
        })
        .catch(() => {});
    }, 1000);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const g = game.current;
  const shown = LEVEL.vehicles.filter((v) => g.remaining.has(v.id) || g.leaving.has(v.id));
  const stars = starsFor(g.bumps);
  const bumpWord = g.bumps === 1 ? "bump" : "bumps";

  return (
    <>
      <div className="lawn">
        <div className="props props--top" aria-hidden="true">
          <House className="prop prop--house" />
          <Tree className="prop prop--tree" />
          <Tree className="prop prop--tree" />
          <House className="prop prop--house" />
        </div>
        <div className="props props--left" aria-hidden="true">
          <House className="prop prop--house" />
          <Tree className="prop prop--tree" />
        </div>

        <div className="board-wrap">
          <div
            ref={boardRef}
            className="board board--hero"
            style={boardStyle(LEVEL.cols, LEVEL.rows)}
            role="group"
            aria-label={phase === "idle" ? "Level 4 board" : "Level 4 board. Arrow keys move between cars; Enter or Space drives one."}
            tabIndex={-1}
          >
            <BoardMarks cols={LEVEL.cols} rows={LEVEL.rows} />
            <div ref={gridRef} className="board__grid">
              {shown.map((v) => {
                const leaving = g.leaving.has(v.id);
                const art = <VehicleArt kind={v.kind} color={v.color} facing={v.facing} length={v.length} />;
                if (phase === "idle") {
                  return (
                    <span
                      key={`idle-${v.id}`}
                      ref={nodeRef(v.id)}
                      className="vehicle vehicle--idle"
                      style={vehicleBoxStyle(v)}
                      onClick={() => start(v.id)}
                    >
                      {art}
                    </span>
                  );
                }
                return (
                  <button
                    key={v.id}
                    ref={nodeRef(v.id)}
                    type="button"
                    className="vehicle vehicle--live"
                    style={vehicleBoxStyle(v)}
                    tabIndex={!leaving && g.active === v.id ? 0 : -1}
                    aria-label={labelOf(v)}
                    aria-hidden={leaving || undefined}
                    onClick={() => tap(v.id)}
                    onKeyDown={(e) => onKey(e, v.id)}
                    onFocus={() => {
                      if (!leaving && g.active !== v.id) {
                        g.active = v.id;
                        rerender();
                      }
                    }}
                  >
                    {art}
                  </button>
                );
              })}
              {puffs.map((p) => (
                <span key={p.key} className="puff" style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${p.delay}ms` }} aria-hidden="true" />
              ))}
              {captions.map((c) => (
                <span key={c.key} className={`caption caption--${c.tone}`} style={{ left: `${c.x}%`, top: `${c.y}%` }} aria-hidden="true">
                  {c.text}
                </span>
              ))}
            </div>
          </div>

          {phase === "won" && (
            <div className="win">
              <Confetti reduced={reduced} />
              <div ref={winRef} className="win__card" tabIndex={-1} role="group" aria-labelledby="win-title" aria-describedby="win-desc">
                <h2 id="win-title" className="win__ribbon">
                  {verdictFor(stars)}
                </h2>
                <div className="win__stars" role="img" aria-label={`${stars} of 3 stars`}>
                  {[0, 1, 2].map((i) => (
                    <StarIcon key={i} filled={i < stars} className={`win__star win__star--${i}`} style={{ animationDelay: `${i * T.starGap}ms` }} />
                  ))}
                </div>
                <p id="win-desc" className="win__text">
                  <span>{g.bumps === 0 ? "No bumps!" : `${g.bumps} ${bumpWord}.`}</span>
                  <span className="win__soon">
                    <ClockIcon size={20} /> Coming soon to Google Play
                  </span>
                </p>
                <button type="button" className="toy-btn toy-btn--primary win__again" onClick={playAgain}>
                  <RestartIcon size={24} /> Play again
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="props props--right" aria-hidden="true">
          <Tree className="prop prop--tree" />
          <House className="prop prop--house" />
        </div>
      </div>

      <div className="play-slot">
        {phase === "idle" ? (
          <>
            <button type="button" className="toy-btn toy-btn--primary toy-btn--play js-only" onClick={() => start()}>
              <span className="toy-btn__main">
                <PlayIcon size={30} /> Play a level
              </span>
              <span className="toy-btn__sub">right here in your browser</span>
            </button>
            <p className="nojs-only play-slot__nojs">Turn on JavaScript to play a level right here.</p>
          </>
        ) : (
          <div className="hud-wrap">
            <div className="hud" role="group" aria-label="Level status">
              <span className="pill">Level 4</span>
              <span className="pill pill--bumps">
                <BumpIcon size={26} />
                <span className="sr-only">Bumps:</span> {g.bumps}
              </span>
              <button type="button" className="round-btn" onClick={restart} aria-label="Restart level">
                <RestartIcon size={26} />
              </button>
            </div>
            <p className="hud-hint">Tap a car. It drives the way it faces.</p>
          </div>
        )}
      </div>

      <p className="sr-only" role="status">
        {message}
      </p>
    </>
  );
}
