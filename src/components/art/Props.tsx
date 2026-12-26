/** Standing toys seen from the front, with the sticker rim and hard shadow (STYLE_GUIDE 8; Toy Town colors 5.4). */

const RIM = "#FFF8EC";
const SHADOW = "#1B1F2A";

export function House({ className }: { className?: string }) {
  const roof = "M10 60L56 18Q60 14.5 64 18L110 60Z";
  return (
    <svg className={className} viewBox="0 0 120 128" aria-hidden="true" focusable="false">
      <g transform="translate(0 6)" fill={SHADOW} opacity={0.3}>
        <rect x={20} y={54} width={80} height={66} rx={4} />
        <path d={roof} stroke={SHADOW} strokeWidth={8} strokeLinejoin="round" />
      </g>
      <g stroke={RIM} strokeWidth={7} strokeLinejoin="round" paintOrder="stroke">
        <rect x={82} y={20} width={13} height={26} rx={2} fill="#A8453F" />
        <rect x={20} y={54} width={80} height={66} rx={4} fill="#FFE7B3" />
        <path d={roof} fill="#EE6E5F" />
      </g>
      <g fill="#3A3F55">
        <rect x={31} y={70} width={15} height={14} rx={3} />
        <rect x={74} y={70} width={15} height={14} rx={3} />
      </g>
      <path d="M51 120V99Q51 90 60 90Q69 90 69 99V120Z" fill="#B04A3A" />
    </svg>
  );
}

export function Tree({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 90 128" aria-hidden="true" focusable="false">
      <g transform="translate(0 6)" fill={SHADOW} opacity={0.3}>
        <rect x={39} y={66} width={12} height={54} rx={4} />
        <circle cx={45} cy={46} r={38} />
      </g>
      <g stroke={RIM} strokeWidth={6} paintOrder="stroke">
        <rect x={39} y={66} width={12} height={54} rx={4} fill="#A9744F" />
        <circle cx={45} cy={46} r={36} fill="#5DB864" />
      </g>
      <circle cx={32} cy={33} r={8} fill="#fff" opacity={0.25} />
    </svg>
  );
}
