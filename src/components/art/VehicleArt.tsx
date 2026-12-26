import type { CarColor, Facing, VehicleKind } from "@/game/level";
import { RIM, shadesOf } from "@/lib/color";

/**
 * A Honkaroo vehicle seen from straight above (STYLE_GUIDE 7.2), drawn nose-up in cell units (1 cell = 100)
 * and turned to face its way. The hard toy shadow always falls down the screen, whatever the facing.
 */
const ANGLE: Record<Facing, number> = { N: 0, E: 90, S: 180, W: -90 };
const RADIUS: Record<VehicleKind, number> = { car: 28, van: 18, bus: 16 };
const WINDOW = "#2B3550";
const HEADLIGHT = "#FFF3C4";

function bodyPath(len: number, kind: VehicleKind) {
  const x0 = 8, y0 = 8, x1 = 92, y1 = len - 8;
  const rn = RADIUS[kind] * 1.3; // the nose is rounder than the tail
  const rt = RADIUS[kind] * 0.65;
  return `M${x0 + rn} ${y0}H${x1 - rn}A${rn} ${rn} 0 0 1 ${x1} ${y0 + rn}V${y1 - rt}A${rt} ${rt} 0 0 1 ${x1 - rt} ${y1}H${x0 + rt}A${rt} ${rt} 0 0 1 ${x0} ${y1 - rt}V${y0 + rn}A${rn} ${rn} 0 0 1 ${x0 + rn} ${y0}Z`;
}

function Headlights({ ink, y = 23 }: { ink: string; y?: number }) {
  return (
    <g>
      {[25, 75].map((x) => (
        <g key={x}>
          <circle cx={x} cy={y} r={12} fill={HEADLIGHT} opacity={0.45} />
          <circle cx={x} cy={y} r={8.5} fill={HEADLIGHT} stroke={ink} strokeWidth={2.5} />
          <circle cx={x - 2.5} cy={y - 2.5} r={2.4} fill="#fff" />
        </g>
      ))}
    </g>
  );
}

function Chevron({ cy, color, opacity }: { cy: number; color: string; opacity: number }) {
  return (
    <path
      d={`M37 ${cy + 8}L50 ${cy - 7}L63 ${cy + 8}`}
      fill="none"
      stroke={color}
      strokeOpacity={opacity}
      strokeWidth={8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Details({ kind, len, color, small, taxiSign }: { kind: VehicleKind; len: number; color: CarColor; small: boolean; taxiSign: boolean }) {
  const s = shadesOf(color);
  const tail = (
    <g fill={s.taillight}>
      <rect x={16} y={len - 15} width={15} height={6} rx={2} />
      <rect x={69} y={len - 15} width={15} height={6} rx={2} />
    </g>
  );
  if (kind === "bus") {
    const windows = [];
    const step = small ? (len - 110) / 2 : 30;
    for (let y = 64; y <= len - 46; y += step) windows.push(y);
    return (
      <g>
        <rect x={34} y={58} width={32} height={len - 104} rx={9} fill={s.roof} />
        <path d="M20 30H80L76 50H24Z" fill={WINDOW} opacity={0.88} />
        <g fill={WINDOW} opacity={0.88}>
          {windows.map((y) => (
            <g key={y}>
              <rect x={15} y={y} width={12} height={17} rx={3} />
              <rect x={73} y={y} width={12} height={17} rx={3} />
            </g>
          ))}
        </g>
        {!small && (
          <g fill="#fff" opacity={0.3}>
            <rect x={41} y={78} width={18} height={18} rx={3} />
            <rect x={41} y={len - 96} width={18} height={18} rx={3} />
          </g>
        )}
        <Headlights ink={s.ink} y={20} />
        {tail}
        <Chevron cy={len / 2} color={s.chevron} opacity={s.chevronOpacity} />
      </g>
    );
  }
  if (kind === "van") {
    return (
      <g>
        <rect x={17} y={40} width={66} height={len - 66} rx={12} fill={s.roof} />
        <path d="M19 40H81L75 66H25Z" fill={WINDOW} opacity={0.88} />
        {!small && (
          <g stroke={s.shade} strokeWidth={4} strokeLinecap="round">
            {[len - 62, len - 50, len - 38].map((y) => (
              <path key={y} d={`M30 ${y}H70`} />
            ))}
          </g>
        )}
        <Headlights ink={s.ink} />
        {tail}
        <Chevron cy={len / 2 - 8} color={s.chevron} opacity={s.chevronOpacity} />
      </g>
    );
  }
  const roofTop = len * 0.25;
  const roofH = len * 0.5;
  return (
    <g>
      <rect x={20} y={roofTop} width={60} height={roofH} rx={16} fill={s.roof} />
      <rect x={66} y={roofTop + 30} width={6} height={roofH - 48} rx={3} fill="#fff" opacity={0.28} />
      <path d={`M23 ${roofTop - 3}H77L71 ${roofTop + 23}H29Z`} fill={WINDOW} opacity={0.88} />
      <rect x={30} y={roofTop + roofH - 14} width={40} height={8} rx={4} fill={WINDOW} opacity={0.5} />
      <Headlights ink={s.ink} />
      {tail}
      {taxiSign ? (
        <g>
          <rect x={22} y={len / 2 - 15} width={56} height={30} rx={7} fill={RIM} stroke="#2B2D42" strokeWidth={4} />
          {[0, 1].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect key={`${r}${c}`} x={26 + c * 9.6} y={len / 2 - 11 + r * 11} width={9.6} height={11} fill={(r + c) % 2 ? RIM : "#2B2D42"} />
            )),
          )}
        </g>
      ) : (
        <Chevron cy={len / 2} color={s.chevron} opacity={s.chevronOpacity} />
      )}
    </g>
  );
}

export interface VehicleArtProps {
  kind: VehicleKind;
  color: CarColor;
  facing: Facing;
  length: number;
  /** Small cells drop fine details (STYLE_GUIDE 7.2, DECISIONS D27). */
  small?: boolean;
  /** The Mintcab taxi's checkered roof sign (decoration only; not a game vehicle). */
  taxiSign?: boolean;
  className?: string;
}

export function VehicleArt({ kind, color, facing, length, small = false, taxiSign = false, className }: VehicleArtProps) {
  const len = length * 100;
  const horizontal = facing === "E" || facing === "W";
  const w = horizontal ? len : 100;
  const h = horizontal ? 100 : len;
  const turn = `translate(${w / 2} ${h / 2}) rotate(${ANGLE[facing]}) translate(-50 ${-len / 2})`;
  const d = bodyPath(len, kind);
  const s = shadesOf(color);
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} overflow="visible" aria-hidden="true" focusable="false">
      <g transform="translate(0 6)" opacity={0.35}>
        <path transform={turn} d={d} fill="#1B1F2A" stroke="#1B1F2A" strokeWidth={8} strokeLinejoin="round" />
      </g>
      <g transform={turn}>
        <path d={d} fill={s.base} stroke={RIM} strokeWidth={8} strokeLinejoin="round" paintOrder="stroke" />
        <Details kind={kind} len={len} color={color} small={small} taxiSign={taxiSign} />
      </g>
    </svg>
  );
}
