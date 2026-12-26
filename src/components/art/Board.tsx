import type { CSSProperties, ReactNode } from "react";

import { boxOf, type Vehicle } from "@/game/level";

import { VehicleArt } from "./VehicleArt";

/**
 * The asphalt playmat (STYLE_GUIDE 8): stall dividers between neighbouring cells of each row and one exit
 * chevron at the end of every row and column. Drawn in board units, 1 cell = 100, with a 0.3-cell margin.
 */
export function BoardMarks({ cols, rows }: { cols: number; rows: number }) {
  const m = 30;
  const lines = [];
  for (let r = 0; r < rows; r += 1) {
    for (let k = 1; k < cols; k += 1) {
      const x = m + k * 100;
      lines.push(<path key={`l${r}-${k}`} d={`M${x} ${m + r * 100 + 22}V${m + (r + 1) * 100 - 22}`} />);
    }
  }
  const chevron = (cx: number, cy: number, angle: number, key: string) => (
    <path key={key} d="M-4 -8L4 0L-4 8" transform={`translate(${cx} ${cy}) rotate(${angle})`} />
  );
  const exits = [];
  for (let r = 0; r < rows; r += 1) {
    const cy = m + r * 100 + 50;
    exits.push(chevron(15, cy, 180, `w${r}`), chevron(m + cols * 100 + 15, cy, 0, `e${r}`));
  }
  for (let c = 0; c < cols; c += 1) {
    const cx = m + c * 100 + 50;
    exits.push(chevron(cx, 15, -90, `n${c}`), chevron(cx, m + rows * 100 + 15, 90, `s${c}`));
  }
  return (
    <svg
      className="board__marks"
      viewBox={`0 0 ${cols * 100 + 2 * m} ${rows * 100 + 2 * m}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#FFF8EC" strokeOpacity={0.4} strokeWidth={3} strokeLinecap="round">
        {lines}
      </g>
      <g fill="none" stroke="#FFF8EC" strokeOpacity={0.7} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
        {exits}
      </g>
    </svg>
  );
}

/** Position of a vehicle's cell box inside the grid, as CSS custom properties. */
export function vehicleBoxStyle(v: Vehicle, shift?: { dx?: number; dy?: number }): CSSProperties {
  const b = boxOf(v);
  return {
    "--x": b.left + (shift?.dx ?? 0),
    "--y": b.top + (shift?.dy ?? 0),
    "--w": b.width,
    "--h": b.height,
  } as CSSProperties;
}

export function boardStyle(cols: number, rows: number): CSSProperties {
  return { "--cols": cols, "--rows": rows } as CSSProperties;
}

/** A still board for illustrations: vehicles, optional per-vehicle shifts (a car caught mid-exit), and an overlay. */
export function StaticBoard({
  cols,
  rows,
  vehicles,
  shifts = {},
  small = true,
  children,
  className = "",
}: {
  cols: number;
  rows: number;
  vehicles: readonly Vehicle[];
  shifts?: Record<string, { dx?: number; dy?: number }>;
  small?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`board-frame ${className}`}>
      <div className="board" style={boardStyle(cols, rows)}>
        <BoardMarks cols={cols} rows={rows} />
        <div className="board__grid">
          {vehicles.map((v) => (
            <span key={v.id} className="vehicle" style={vehicleBoxStyle(v, shifts[v.id])}>
              <VehicleArt kind={v.kind} color={v.color} facing={v.facing} length={v.length} small={small} />
            </span>
          ))}
          {children}
        </div>
      </div>
    </div>
  );
}
