import type { CarColor } from "@/game/level";

/** Vehicle base colors (STYLE_GUIDE 5.2, tokens.json `cars`). */
export const CAR_BASE: Record<CarColor, string> = {
  cherry: "#E8394A",
  tangerine: "#F5791A",
  sunflower: "#FFDA4D",
  mint: "#16B47C",
  sky: "#6CC8F7",
  cobalt: "#3355D1",
  orchid: "#D561C2",
  snow: "#F7F3EA",
};

/** Spoken names, for screen readers. */
export const CAR_NAME: Record<CarColor, string> = {
  cherry: "red",
  tangerine: "orange",
  sunflower: "yellow",
  mint: "green",
  sky: "light blue",
  cobalt: "blue",
  orchid: "pink",
  snow: "white",
};

export const RIM = "#FFF8EC";

function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function hex([r, g, b]: [number, number, number]) {
  return `#${[r, g, b].map((c) => Math.round(Math.min(255, Math.max(0, c))).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

/** Mix toward white by `amount` (0..1): "lightened 18%". */
export const lighten = (c: string, amount: number) => hex(rgb(c).map((v) => v + (255 - v) * amount) as [number, number, number]);
/** Mix toward black by `amount` (0..1): "darkened 22%". */
export const darken = (c: string, amount: number) => hex(rgb(c).map((v) => v * (1 - amount)) as [number, number, number]);

function luminance(c: string) {
  const [r, g, b] = rgb(c).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** The three generated shades of a vehicle color, made by one function so every color behaves the same (STYLE_GUIDE 5.2). */
export function shadesOf(color: CarColor) {
  const base = CAR_BASE[color];
  const roof = lighten(base, 0.18);
  const ink = darken(base, 0.55);
  // Direction chevron: the rim color where it reaches 3:1 against the roof, otherwise the car's own ink (STYLE_GUIDE 7.2).
  const rimOnRoof = hex(rgb(roof).map((v, i) => v * 0.1 + rgb(RIM)[i] * 0.9) as [number, number, number]);
  const chevron = contrast(rimOnRoof, roof) >= 3 ? RIM : ink;
  return {
    base,
    roof,
    shade: darken(base, 0.22),
    ink,
    chevron,
    chevronOpacity: chevron === RIM ? 0.9 : 1,
    taillight: color === "cherry" ? "#9E1F2C" : "#E8394A",
  };
}
