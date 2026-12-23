import type { CSSProperties, ReactNode } from "react";
import { PATHS } from "./paths";

/* Pictograms in the manner of Isotype: one drawing stands for one thing, and amounts are shown by repeating it. */

export const C = { ink: "#1b1b1b", blue: "#1f3f7a", mid: "#8fa8cd", pale: "#cfdaeb", wash: "#eaf0f8", red: "#9c2f2a", blush: "#f3d9d5", grey: "#c9ced6", faint: "#e4e8ee" } as const;
export const r1 = (n: number) => Math.round(n * 10) / 10;

export function Icon({ n, x, y, s, fill = C.blue, style, className }: { n: keyof typeof PATHS; x: number; y: number; s: number; fill?: string; style?: CSSProperties; className?: string }) {
  return <g style={style} className={className}><path d={PATHS[n]} fill={fill} transform={`translate(${r1(x - s / 2)} ${r1(y - s / 2)}) scale(${s / 256})`} /></g>;
}

/** A coin and a padlock, drawn here because the library versions read as a drum and a handbag at this size. */
export function Coin({ x, y, s, fill = C.blue, on = "#fff" }: { x: number; y: number; s: number; fill?: string; on?: string }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${s / 100})`}>
      <circle r="46" fill={fill} /><circle r="36" fill="none" stroke={on} strokeWidth="4" />
      <path d="M-15 -21L0 -2L15 -21M0 -2V23M-14 2H14M-14 12H14" fill="none" stroke={on} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
export function Lock({ x, y, s, fill = C.blue, on = "#fff" }: { x: number; y: number; s: number; fill?: string; on?: string }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${s / 100})`}>
      <path d="M-21 -6V-22A21 21 0 0 1 21 -22V-6" fill="none" stroke={fill} strokeWidth="11" />
      <rect x="-36" y="-9" width="72" height="55" rx="6" fill={fill} />
      <circle cy="13" r="8" fill={on} /><path d="M-3.6 15H3.6L6 32H-6Z" fill={on} />
    </g>
  );
}

type Hand = [x: number, y: number];
interface Figure { x: number; y: number; h: number; fill?: string; left?: Hand; right?: Hand; flip?: boolean; children?: ReactNode }

/** Feet at (x, y), height h. Hands are given on a 100-unit body, so that a figure can point at or hold something. */
export function Person({ x, y, h, fill = C.blue, left = [-19, -34], right = [19, -34], children }: Figure) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(h) / 100})`}>
      <circle cx="0" cy="-88" r="11.5" fill={fill} />
      <path d="M-15 -66Q-15 -73 -8 -73H8Q15 -73 15 -66V-38H10.5V-2Q10.5 0 8.5 0H3Q1.2 0 1.2 -2V-34H-1.2V-2Q-1.2 0 -3 0H-8.5Q-10.5 0 -10.5 -2V-38H-15Z" fill={fill} />
      <path d={`M-14 -67Q-20 -52 ${left[0]} ${left[1]}M14 -67Q20 -52 ${right[0]} ${right[1]}`} fill="none" stroke={fill} strokeWidth="7" strokeLinecap="round" />
      {children}
    </g>
  );
}

export function Robot({ x, y, h, fill = C.blue, left = [-26, -26], right = [26, -26], look = 0, children }: Figure & { look?: number }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(h) / 100})`}>
      <path d="M0 -90V-97" stroke={fill} strokeWidth="3" />
      <circle cx="0" cy="-98" r="3.6" fill={fill} />
      <rect x="-21" y="-91" width="42" height="31" rx="7" fill={fill} />
      <circle cx={-8 + look} cy="-76" r="4.4" fill="#fff" /><circle cx={8 + look} cy="-76" r="4.4" fill="#fff" />
      <rect x="-17" y="-56" width="34" height="35" rx="5" fill={fill} />
      <rect x="-12" y="-19" width="8.5" height="19" rx="2" fill={fill} /><rect x="3.5" y="-19" width="8.5" height="19" rx="2" fill={fill} />
      <path d={`M-19 -50Q-27 -40 ${left[0]} ${left[1]}M19 -50Q27 -40 ${right[0]} ${right[1]}`} fill="none" stroke={fill} strokeWidth="6.5" strokeLinecap="round" />
      {children}
    </g>
  );
}

/** The same girl wherever she appears; only her coat changes. */
export function Girl({ x, y, h, coat = C.blue }: { x: number; y: number; h: number; coat?: string }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(h) / 100})`}>
      <path d="M-17 -84Q-17 -101 0 -101Q17 -101 17 -84V-62H-17Z" fill={C.ink} />
      <circle cx="0" cy="-82" r="11.5" fill="#f4e3d3" />
      <path d="M-12 -84Q-10 -95 3 -94Q12 -92 12 -83Q4 -84 0 -90Q-4 -84 -12 -84Z" fill={C.ink} />
      <rect x="-8" y="-24" width="6" height="24" fill={C.ink} /><rect x="2" y="-24" width="6" height="24" fill={C.ink} />
      <path d="M-12 -67H12Q17 -66 18 -60L24 -36L18 -34L15 -45L21 -17H-21L-15 -45L-18 -34L-24 -36L-18 -60Q-17 -66 -12 -67Z" fill={coat} />
      <path d="M-6 -67L0 -58L6 -67Z" fill="#fff" />
      <path d="M0 -58V-17" stroke="#fff" strokeWidth="1.6" />
    </g>
  );
}

/** A horse facing left; feet at (x, y), height h. */
export function Horse({ x, y, h, fill = C.mid }: { x: number; y: number; h: number; fill?: string }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(h) / 100})`}>
      <path d="M33 -57Q47 -52 43 -24" fill="none" stroke={fill} strokeWidth="6.5" strokeLinecap="round" />
      <path d="M-18 -62Q-30 -70 -38 -88L-39 -98L-46 -91Q-58 -86 -69 -74Q-73 -69 -70 -66Q-66 -62 -61 -65Q-54 -69 -47 -69Q-43 -56 -36 -46Q-33 -39 -31 -34L-30 0H-22L-20 -32L-17 -32L-15 0H-7L-7 -33Q6 -30 17 -35L19 -20L16 0H24L28 -20L31 0H39L36 -22Q41 -38 38 -52Q34 -62 20 -62Q0 -57 -18 -62Z" fill={fill} />
    </g>
  );
}

export function Film({ x, y, w, h, on, children }: { x: number; y: number; w: number; h: number; on?: string; children?: ReactNode }) {
  const holes = Math.max(4, Math.round(w / 22));
  const gap = w / holes;
  return (
    <g transform={`translate(${r1(x)} ${r1(y)})`}>
      <rect width={w} height={h} fill={on ?? C.ink} />
      {Array.from({ length: holes }, (_, i) => [5, h - 12].map((t) => <rect key={`${i}-${t}`} x={r1(gap * i + gap / 2 - 4)} y={t} width="8" height="7" rx="1.5" fill="#fff" />))}
      <rect x="6" y="17" width={w - 12} height={h - 34} fill="#fff" />
      {children}
    </g>
  );
}

export function Go({ d, color = C.ink, w = 2 }: { d: string; color?: string; w?: number }) {
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
}
