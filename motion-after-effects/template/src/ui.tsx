import React from "react";
import { Easing, interpolate, spring } from "remotion";
import { loadFont as loadSpace } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadCairo } from "@remotion/google-fonts/Cairo";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

/* ===== YOUR BRAND: change these and every scene follows ===== */
export const BRAND = {
  name: "your name", // shown in the bottom-right corner label of every scene
  initials: "YN", // shown in the brand mark
};

/* Colour tokens: dark studio + one accent. Swap signal / signalLight for your brand colour. */
export const C = {
  signal: "#2A44E0",
  signalLight: "#8C9BFF",
  signalGlow: "rgba(42,68,224,0.55)",
  ink: "#0E0F1A",
  ink2: "#151726",
  ink3: "#1D2033",
  slate: "#3D3F4D",
  muted: "#7D8099",
  dim: "rgba(255,255,255,0.32)",
  white: "#FFFFFF",
  paper: "#F3EEE4",
  claude: "#D97757", // only for the Claude mark and the word "Claude"
} as const;

const space = loadSpace("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;
const cairo = loadCairo("normal", { weights: ["400", "700"], subsets: ["arabic", "latin"] }).fontFamily;
const inter = loadInter("normal", { weights: ["400", "600", "700"], subsets: ["latin"] }).fontFamily;
const mono = loadMono("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;

export const F = {
  head: `${space}, ${cairo}, sans-serif`,
  ar: `${cairo}, sans-serif`,
  body: `${inter}, ${cairo}, sans-serif`,
  mono: `${mono}, monospace`,
} as const;

export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...CL, easing: EASE });
export const pop = (f: number, fps: number, delay = 0) =>
  spring({ frame: f - delay, fps, config: { damping: 13, stiffness: 170, mass: 0.7 } });

/* ---------------------------------------------------------------- brand marks */
export const Loop: React.FC<{ size?: number }> = ({ size = 200 }) => (
  /* generic brand mark: rounded square + your initials. Replace with your own logo SVG. */
  <svg width={size} height={size * 0.5} viewBox="0 0 200 100">
    <rect x={55} y={5} width={90} height={90} rx={22} fill={C.signal} />
    <text x={100} y={64} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={40} fill={C.white}>
      {BRAND.initials}
    </text>
  </svg>
);

export const ClaudeMark: React.FC<{ size?: number }> = ({ size = 24 }) => {
  const lens = [1, 0.78, 0.94, 0.72, 0.98, 0.8, 0.9, 0.74, 1, 0.82, 0.92, 0.76];
  return (
    <svg width={size} height={size} viewBox="-100 -100 200 200">
      {lens.map((l, i) => (
        <path key={i} d={`M -11 0 L -5.5 ${-92 * l} Q 0 ${-92 * l - 8} 5.5 ${-92 * l} L 11 0 Z`} fill={C.claude} transform={`rotate(${i * 30})`} />
      ))}
      <circle r={20} fill={C.claude} />
    </svg>
  );
};
