/**
 * Honkaroo puzzle rules, as the game plays them:
 * - A vehicle only moves forward, the way it faces.
 * - Tapped with a clear road ahead, it drives off the board.
 * - Tapped with something in the way, it bumps the first vehicle ahead and rolls back to its spot.
 * - Stars: no bumps = 3 (Perfect!), 1–2 bumps = 2 (Great!), 3 or more = 1 (Cleared!).
 */

export type Facing = "N" | "E" | "S" | "W";
export type VehicleKind = "car" | "van" | "bus";
export type CarColor = "cherry" | "tangerine" | "sunflower" | "mint" | "sky" | "cobalt" | "orchid" | "snow";

export interface Vehicle {
  id: string;
  /** Front cell. (0, 0) is the top-left cell; y grows downward. */
  x: number;
  y: number;
  facing: Facing;
  length: number;
  kind: VehicleKind;
  color: CarColor;
}

export interface Level {
  number: number;
  cols: number;
  rows: number;
  vehicles: readonly Vehicle[];
}

export const STEP: Record<Facing, readonly [number, number]> = {
  N: [0, -1],
  E: [1, 0],
  S: [0, 1],
  W: [-1, 0],
};

/** Honkaroo's real Level 4 (Toy Town), as the game ships it: 6 x 6, no obstacles, clears in 6 taps. */
export const LEVEL_4: Level = {
  number: 4,
  cols: 6,
  rows: 6,
  vehicles: [
    { id: "red-top", x: 5, y: 0, facing: "E", length: 2, kind: "car", color: "cherry" },
    { id: "green", x: 1, y: 2, facing: "S", length: 2, kind: "car", color: "mint" },
    { id: "red", x: 2, y: 2, facing: "S", length: 2, kind: "car", color: "cherry" },
    { id: "bus", x: 3, y: 3, facing: "E", length: 3, kind: "bus", color: "sky" },
    { id: "yellow-car", x: 4, y: 2, facing: "N", length: 2, kind: "car", color: "sunflower" },
    { id: "van", x: 2, y: 5, facing: "W", length: 2, kind: "van", color: "sunflower" },
  ],
};

/** Every cell a vehicle covers, front first. */
export function cellsOf(v: Vehicle): Array<[number, number]> {
  const [dx, dy] = STEP[v.facing];
  return Array.from({ length: v.length }, (_, i) => [v.x - dx * i, v.y - dy * i] as [number, number]);
}

/** The cell rectangle a vehicle covers: left, top, width and height in cells. */
export function boxOf(v: Vehicle) {
  const cells = cellsOf(v);
  const xs = cells.map(([x]) => x);
  const ys = cells.map(([, y]) => y);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  return { left, top, width: Math.max(...xs) - left + 1, height: Math.max(...ys) - top + 1 };
}

const key = (x: number, y: number) => `${x},${y}`;

export type Move =
  | { kind: "exit"; id: string; cellsToEdge: number }
  | { kind: "bump"; id: string; blockerId: string; freeCells: number };

/** What happens when `id` is tapped while only the vehicles in `remaining` are on the board. */
export function tryMove(level: Level, remaining: ReadonlySet<string>, id: string): Move {
  const v = level.vehicles.find((c) => c.id === id);
  if (!v) throw new Error(`No vehicle "${id}" in level ${level.number}`);
  const taken = new Map<string, string>();
  for (const other of level.vehicles) {
    if (other.id === id || !remaining.has(other.id)) continue;
    for (const [x, y] of cellsOf(other)) taken.set(key(x, y), other.id);
  }
  const [dx, dy] = STEP[v.facing];
  let x = v.x + dx;
  let y = v.y + dy;
  let free = 0;
  while (x >= 0 && y >= 0 && x < level.cols && y < level.rows) {
    const blockerId = taken.get(key(x, y));
    if (blockerId) return { kind: "bump", id, blockerId, freeCells: free };
    free += 1;
    x += dx;
    y += dy;
  }
  return { kind: "exit", id, cellsToEdge: free };
}

export function starsFor(bumps: number): 1 | 2 | 3 {
  if (bumps === 0) return 3;
  if (bumps <= 2) return 2;
  return 1;
}

export function verdictFor(stars: 1 | 2 | 3): "Perfect!" | "Great!" | "Cleared!" {
  return stars === 3 ? "Perfect!" : stars === 2 ? "Great!" : "Cleared!";
}

/** Checks that no two vehicles share a cell and every vehicle is on the board. Returns the problems found. */
export function validate(level: Level): string[] {
  const problems: string[] = [];
  const seen = new Map<string, string>();
  for (const v of level.vehicles) {
    for (const [x, y] of cellsOf(v)) {
      if (x < 0 || y < 0 || x >= level.cols || y >= level.rows) problems.push(`${v.id} leaves the board at ${x},${y}`);
      const owner = seen.get(key(x, y));
      if (owner) problems.push(`${v.id} overlaps ${owner} at ${x},${y}`);
      seen.set(key(x, y), v.id);
    }
  }
  return problems;
}

/**
 * Shortest list of taps that clears the board with no bumps, or null when the level cannot be cleared.
 * Vehicles never move except to leave, so a board state is just the set of vehicles still on it.
 */
export function solve(level: Level): string[] | null {
  const ids = level.vehicles.map((v) => v.id);
  const full = (1 << ids.length) - 1;
  const prev = new Map<number, { from: number; id: string }>();
  const queue = [full];
  const seen = new Set([full]);
  while (queue.length) {
    const state = queue.shift()!;
    if (state === 0) {
      const taps: string[] = [];
      for (let s = 0; s !== full; ) {
        const step = prev.get(s)!;
        taps.unshift(step.id);
        s = step.from;
      }
      return taps;
    }
    const remaining = new Set(ids.filter((_, i) => state & (1 << i)));
    ids.forEach((id, i) => {
      if (!(state & (1 << i))) return;
      if (tryMove(level, remaining, id).kind !== "exit") return;
      const next = state & ~(1 << i);
      if (seen.has(next)) return;
      seen.add(next);
      prev.set(next, { from: state, id });
      queue.push(next);
    });
  }
  return null;
}
