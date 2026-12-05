import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, F, ClaudeMark, ease, pop } from "./ui";
import { BL, Corners, OR } from "./scenes";

/* More scenes: ribbon, stickers, pixel dissolve, level bar, storm, smooth particles, CTA. Contract: ({f, w, h}). */
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type P = { f: number; w: number; h: number };
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const YEL = "#FFD23F";
const GRN = "#2BD97C";
const PNK = "#FF5FA0";
const RED = "#E0182D";

/* 22. multi-colour letters drop in, bounce, then ride a wave */
export const Rainbow: React.FC<P> = ({ f, w, h }) => {
  const word = "MOTION";
  const cols = [OR, BL, YEL, GRN, PNK, C.white];
  const size = w / 4.6;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #2A63FF 0%, #7FB2FF 55%, #CFE3FF 100%)", alignItems: "center", justifyContent: "center" }}>
      {/* soft cloud blobs */}
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: (i * 0.36 - 0.1) * w + f * (0.6 + i * 0.3), top: h * (0.12 + i * 0.07), width: 260, height: 90, borderRadius: 60, background: "rgba(255,255,255,0.75)", filter: "blur(8px)" }} />
      ))}
      <div style={{ display: "flex", gap: 2 }}>
        {word.split("").map((ch, i) => {
          const s = pop(f, 30, 2 + i * 3);
          const y = (1 - s) * -h * 0.6 + (f > 26 ? Math.sin(f * 0.3 - i * 0.8) * 16 : 0);
          const r = (1 - s) * (i % 2 ? 40 : -40);
          const col = cols[i];
          return (
            <div key={i} style={{ fontFamily: F.head, fontWeight: 700, fontSize: size, lineHeight: 1, color: col, transform: `translateY(${y}px) rotate(${r}deg)`, textShadow: `0 6px 0 rgba(0,0,0,0.25), 0 12px 0 rgba(0,0,0,0.15), 0 20px 30px rgba(0,0,0,0.25)`, WebkitTextStroke: col === C.white ? "3px #0E0F1A" : "0" }}>
              {ch}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", bottom: h * 0.2, fontFamily: F.mono, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: C.ink, opacity: ease(f, 22, 30) }}>WRITTEN IN CODE</div>
      <Corners n={22} dark={false} />
    </AbsoluteFill>
  );
};

/* 23. a ribbon of frames flies through 3D space */
export const Ribbon: React.FC<P> = ({ f, w, h }) => {
  const grads = [
    [OR, "#7A2207"],
    [BL, "#0A1250"],
    ["#E6EDF3", "#9FB0C2"],
    [PNK, "#5A0F3A"],
    [YEL, "#7A5A00"],
    ["#1D2033", "#07091A"],
    [GRN, "#0B4D2C"],
    ["#8C9BFF", "#2A2F80"],
    [OR, "#3A0E02"],
    [BL, "#050816"],
  ];
  const t = ease(f, 0, 40);
  const txt = ease(f, 14, 24);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #1A1C2E 0%, #050608 75%)", perspective: 1100, overflow: "hidden" }}>
      {grads.map((g, i) => {
        const u = i - 4.5 - (1 - t) * 6 + f * 0.02;
        const x = w / 2 + u * 130 - 60;
        const y = h * 0.42 - u * 70 + Math.sin(u * 0.7) * 30;
        const z = -Math.abs(u) * 90;
        return (
          <div key={i} style={{ position: "absolute", left: x - 85, top: y - 115, width: 170, height: 230, borderRadius: 16, background: `linear-gradient(140deg, ${g[0]}, ${g[1]})`, transform: `translateZ(${z}px) rotateY(${-32 + u * 4}deg) rotateZ(${-18}deg)`, boxShadow: "0 20px 50px rgba(0,0,0,0.55)", border: "2px solid rgba(255,255,255,0.15)", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 20, top: 24, width: 70, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.6)" }} />
            <div style={{ position: "absolute", left: 20, top: 44, width: 110, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.3)" }} />
            <div style={{ position: "absolute", right: -20, bottom: -20, width: 120, height: 120, borderRadius: i % 3 === 0 ? 60 : 18, background: "rgba(255,255,255,0.22)", transform: `rotate(${f * 3 + i * 30}deg)` }} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: h * 0.12, display: "flex", justifyContent: "center", gap: 18, fontFamily: F.head, fontWeight: 700, fontSize: 64, color: C.white, letterSpacing: -1 }}>
        {["FRAME", "BY", "FRAME"].map((wd, i) => (
          <span key={i} style={{ opacity: ease(f, 14 + i * 4, 20 + i * 4), transform: `translateY(${(1 - ease(f, 14 + i * 4, 20 + i * 4)) * 40}px)`, color: i === 1 ? OR : C.white }}>
            {wd}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", top: 60, left: 0, right: 0, textAlign: "center", fontFamily: F.mono, fontSize: 20, letterSpacing: 4, color: C.muted, opacity: txt }}>0 KEYFRAMES BY HAND</div>
      <Corners n={23} />
    </AbsoluteFill>
  );
};

/* sticker icons */
const Sticker: React.FC<{ k: number; size: number }> = ({ k, size }) => {
  const s = size;
  if (k === 0)
    return (
      <svg width={s} height={s} viewBox="0 0 48 48">
        <path d="M24 2 L28 20 L46 24 L28 28 L24 46 L20 28 L2 24 L20 20 Z" fill={YEL} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
      </svg>
    );
  if (k === 1)
    return (
      <svg width={s} height={s} viewBox="0 0 48 48">
        <path d="M24 3 C30 13 38 18 38 29 C38 38 31 45 24 45 C17 45 10 38 10 29 C10 22 15 18 17 12 C19 18 22 20 24 20 C24 14 22 8 24 3 Z" fill={OR} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M24 26 C27 31 30 33 30 37 C30 41 27 43 24 43 C21 43 18 41 18 37 C18 33 22 31 24 26 Z" fill={YEL} />
      </svg>
    );
  if (k === 2)
    return (
      <svg width={s} height={s} viewBox="0 0 48 48">
        <path d="M6 8 H42 A4 4 0 0 1 46 12 V32 A4 4 0 0 1 42 36 H20 L10 44 V36 H6 A4 4 0 0 1 2 32 V12 A4 4 0 0 1 6 8 Z" fill={C.white} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
        <circle cx={14} cy={22} r={3} fill={C.ink} />
        <circle cx={24} cy={22} r={3} fill={C.ink} />
        <circle cx={34} cy={22} r={3} fill={C.ink} />
      </svg>
    );
  if (k === 3)
    return (
      <svg width={s} height={s} viewBox="0 0 48 48">
        <path d="M24 42 C10 32 3 24 3 15 C3 8 8 4 14 4 C18 4 22 6 24 10 C26 6 30 4 34 4 C40 4 45 8 45 15 C45 24 38 32 24 42 Z" fill={RED} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg width={s} height={s} viewBox="0 0 48 48">
      <rect x={3} y={14} width={42} height={30} rx={4} fill={C.ink} stroke={C.white} strokeWidth={2.5} />
      <path d="M3 14 L8 4 H45 L40 14 Z" fill={C.white} stroke={C.ink} strokeWidth={2} />
      <path d="M15 4 L10 14 M27 4 L22 14 M39 4 L34 14" stroke={C.ink} strokeWidth={4} />
      <path d="M20 22 L32 29 L20 36 Z" fill={OR} />
    </svg>
  );
};

/* 24. word-by-word caption, current word boxed, stickers pop around it */
export const Stickers: React.FC<P> = ({ f, w, h }) => {
  const words = ["Claude", "wrote", "every", "frame."];
  const per = 9;
  const cur = Math.min(words.length - 1, Math.floor(f / per));
  const spots = [
    { x: 0.14, y: 0.24, k: 4, r: -14, d: 2 },
    { x: 0.8, y: 0.2, k: 1, r: 12, d: 9 },
    { x: 0.1, y: 0.66, k: 3, r: -8, d: 18 },
    { x: 0.84, y: 0.7, k: 2, r: 10, d: 24 },
    { x: 0.6, y: 0.82, k: 0, r: 0, d: 30 },
    { x: 0.32, y: 0.12, k: 0, r: 20, d: 14 },
  ];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #2A0B10 0%, #0A0405 75%)", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", width: w * 0.8, height: w * 0.8, borderRadius: "50%", border: "2px solid rgba(255,80,80,0.18)", transform: `scale(${0.9 + 0.1 * Math.sin(f * 0.2)})` }} />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px 18px", width: w * 0.86 }}>
        {words.map((wd, i) => {
          const on = i <= cur;
          const s = pop(f, 30, i * per);
          return (
            <span key={i} style={{ fontFamily: F.head, fontWeight: 700, fontSize: 92, lineHeight: 1.15, color: C.white, opacity: on ? 1 : 0, padding: "0 16px", borderRadius: 14, background: i === cur ? RED : "transparent", transform: `scale(${on ? 0.6 + 0.4 * s : 0.6})`, display: "inline-block" }}>
              {wd}
            </span>
          );
        })}
      </div>
      {spots.map((p, i) => {
        const s = pop(f, 30, p.d);
        const wob = Math.sin(f * 0.25 + i) * 6;
        return (
          <div key={i} style={{ position: "absolute", left: p.x * w - 40, top: p.y * h - 40, transform: `scale(${s}) rotate(${p.r + wob}deg)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.5))" }}>
            <Sticker k={p.k} size={80} />
          </div>
        );
      })}
      <Corners n={24} />
    </AbsoluteFill>
  );
};

/* 25. pixel-block dissolve: squares fill the screen, then clear to the next reveal */
export const PixelDissolve: React.FC<P> = ({ f, w, h }) => {
  const cols = 10;
  const sz = w / cols;
  const rows = Math.ceil(h / sz);
  const pal = [OR, RED, C.white, "#3A0E10", BL, "#FF8A5B"];
  const cells: React.ReactElement[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      const tin = rnd(i) * 12;
      const tout = 16 + rnd(i + 999) * 12;
      const on = f >= tin && f < tout;
      if (on) cells.push(<div key={i} style={{ position: "absolute", left: c * sz, top: r * sz, width: sz + 1, height: sz + 1, background: pal[Math.floor(rnd(i + 7) * pal.length)] }} />);
    }
  const rev = ease(f, 16, 28);
  return (
    <AbsoluteFill style={{ background: C.ink, alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, transform: `scale(${0.8 + 0.2 * rev})` }}>
        <ClaudeMark size={220} />
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 26, letterSpacing: 6, color: C.white }}>PIXEL DISSOLVE</div>
      </div>
      {cells}
      <Corners n={25} />
    </AbsoluteFill>
  );
};

/* 26. segmented level bar fills to MAX */
export const Level: React.FC<P> = ({ f, w, h }) => {
  const segs = 12;
  const fill = interpolate(f, [4, 30], [0, segs], CL);
  const pct = Math.round((fill / segs) * 100);
  const full = fill >= segs;
  const flash = full ? interpolate(f, [30, 36], [0.5, 0], CL) : 0;
  const bw = w - 120;
  const gap = 8;
  const sw = (bw - gap * (segs - 1)) / segs;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #241008 0%, #080404 75%)" }}>
      <div style={{ position: "absolute", top: h * 0.2, left: 0, right: 0, textAlign: "center", fontFamily: F.head, fontWeight: 700, fontSize: 96, color: C.white, letterSpacing: -2 }}>
        PRO <span style={{ color: OR }}>LEVEL</span>
      </div>
      <div style={{ position: "absolute", top: h * 0.46, left: 60, display: "flex", gap }}>
        {Array.from({ length: segs }, (_, i) => {
          const a = Math.max(0, Math.min(1, fill - i));
          const col = i < 4 ? BL : i < 8 ? "#8C6BFF" : OR;
          return <div key={i} style={{ width: sw, height: 90, borderRadius: 8, background: a > 0 ? col : "rgba(255,255,255,0.08)", opacity: 0.35 + 0.65 * a, transform: `scaleY(${0.7 + 0.3 * a})`, boxShadow: a > 0.9 ? `0 0 20px ${col}` : "none" }} />;
        })}
      </div>
      <div style={{ position: "absolute", top: h * 0.46 + 110, left: 60, right: 60, display: "flex", justifyContent: "space-between", fontFamily: F.mono, fontSize: 22, color: C.muted, letterSpacing: 3 }}>
        <span>LEVEL</span>
        <span style={{ color: C.white, fontWeight: 700 }}>{pct}%</span>
      </div>
      <div style={{ position: "absolute", top: h * 0.66, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "8px 30px", borderRadius: 12, background: OR, fontFamily: F.head, fontWeight: 700, fontSize: 52, color: C.ink, transform: `scale(${full ? pop(f, 30, 30) : 0}) rotate(-4deg)` }}>MAX</div>
      </div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      <Corners n={26} />
    </AbsoluteFill>
  );
};

/* 27. storm clouds, lightning strikes, 3D gold type flies in */
export const Storm: React.FC<P> = ({ f, w, h }) => {
  const strikes = [8, 30];
  const flashA = strikes.reduce((m, s) => Math.max(m, interpolate(f - s, [0, 1, 6], [0, 0.85, 0], CL)), 0);
  const boltOn = strikes.some((s) => f >= s && f < s + 5);
  const z = ease(f, 4, 26);
  const bolt = "M420 0 L380 160 L430 170 L360 330 L410 340 L330 520";
  const layers = 10;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #1C2A55 0%, #070A18 80%)", overflow: "hidden" }}>
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: rnd(i) * w - 160 + Math.sin(f * 0.04 + i) * 30, top: rnd(i + 3) * h * 0.9 - 80, width: 360, height: 220, borderRadius: "50%", background: `radial-gradient(circle, rgba(${120 + i * 8},${140 + i * 6},200,0.45) 0%, transparent 70%)`, filter: "blur(14px)" }} />
      ))}
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: boltOn ? 1 : 0 }}>
        <path d={bolt} fill="none" stroke="#DCE6FF" strokeWidth={7} strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 16px #8CB4FF)" }} />
      </svg>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", perspective: 900 }}>
        <div style={{ position: "relative", transform: `scale(${0.25 + 0.75 * z}) rotateX(${(1 - z) * 50 + 12}deg)`, opacity: z }}>
          {Array.from({ length: layers }, (_, i) => (
            <div key={i} style={{ position: i === layers - 1 ? "relative" : "absolute", left: 0, top: 0, transform: `translate(${(layers - 1 - i) * 1.5}px, ${(layers - 1 - i) * 3}px)`, fontFamily: F.head, fontWeight: 700, fontSize: 128, lineHeight: 1, letterSpacing: -4, whiteSpace: "nowrap", color: i === layers - 1 ? "transparent" : "#6B3A08", backgroundImage: i === layers - 1 ? "linear-gradient(180deg, #FFF3B0 0%, #FFC83D 45%, #D9831A 100%)" : "none", WebkitBackgroundClip: i === layers - 1 ? "text" : undefined, backgroundClip: i === layers - 1 ? "text" : undefined }}>
              100% CODE
            </div>
          ))}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#E8EEFF", opacity: flashA }} />
      <Corners n={27} />
    </AbsoluteFill>
  );
};

/* 6b. smooth particles: no hold between ring and burst, ring keeps spinning, no wrap jumps, burst completes in 44 f */
export const ParticlesSmooth: React.FC<P> = ({ f, w, h }) => {
  const N = 420;
  const toRing = ease(f, 0, 18);
  const burst = interpolate(f, [16, 40], [0, 1], { ...CL, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const spin = f * 0.035;
  const cx = w / 2;
  const cy = h / 2;
  const els: React.ReactElement[] = [];
  for (let i = 0; i < N; i++) {
    const th = rnd(i * 3 + 1) * Math.PI * 2 + spin;
    const sx = (rnd(i * 3 + 2) * 1.4 - 0.2) * w + f * 6 * (0.5 + rnd(i + 501));
    const sy = rnd(i * 7 + 3) * h;
    const rr = 150 + rnd(i + 901) * 30;
    const rx = cx + Math.cos(th) * rr;
    const ry = cy + Math.sin(th) * rr * 0.92;
    const x = interpolate(toRing, [0, 1], [sx, rx]);
    const y = interpolate(toRing, [0, 1], [sy, ry]);
    const len = 6 + burst * (40 + rnd(i + 1301) * 170);
    const r0 = rr * (1 - burst * 0.75);
    // blend from the ring dash into the burst ray, so there is no jump at burst start
    const bx0 = cx + Math.cos(th) * r0;
    const by0 = cy + Math.sin(th) * r0 * 0.92;
    const bx1 = cx + Math.cos(th) * (r0 + len);
    const by1 = cy + Math.sin(th) * (r0 + len) * 0.92;
    const m = Math.min(1, burst * 4);
    const x0 = interpolate(m, [0, 1], [x - 8, bx0]);
    const y0 = interpolate(m, [0, 1], [y, by0]);
    const x1 = interpolate(m, [0, 1], [x, bx1]);
    const y1 = interpolate(m, [0, 1], [y, by1]);
    const hue = rnd(i + 1701);
    els.push(<line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={hue > 0.85 ? OR : hue > 0.7 ? "#8C9BFF" : "rgba(255,255,255,0.85)"} strokeWidth={1.4} strokeLinecap="round" />);
  }
  return (
    <AbsoluteFill style={{ background: "#05060B" }}>
      <svg width={w} height={h}>
        {els}
        <circle cx={cx} cy={cy} r={6 * burst} fill={BL} style={{ filter: `drop-shadow(0 0 10px ${BL})` }} />
      </svg>
      <Corners n={6} />
    </AbsoluteFill>
  );
};

/* CTA: comment the keyword to get the skill */
export const CtaSkill: React.FC<P> = ({ f }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #1A2470 0%, ${C.ink} 70%)`, alignItems: "center", justifyContent: "center", gap: 16 }}>
    <div style={{ fontFamily: F.ar, fontSize: 40, color: C.white, direction: "rtl" }}>اكتب في الكومنتات</div>
    <div style={{ transform: `scale(${pop(f, 30, 2)})`, padding: "6px 50px", border: `4px solid ${C.signal}`, borderRadius: 18, background: "rgba(42,68,224,0.25)", fontFamily: F.ar, fontWeight: 700, fontSize: 124, color: C.white, lineHeight: 1.3 }}>موشن</div>
    <div style={{ display: "flex", alignItems: "center", gap: 12, opacity: ease(f, 10, 20), transform: `translateY(${(1 - ease(f, 10, 20)) * 16}px)` }}>
      <div style={{ padding: "6px 16px", borderRadius: 10, background: "#0F1222", border: "2px solid rgba(140,155,255,0.35)", fontFamily: F.mono, fontSize: 22, color: C.white }}>SKILL.md</div>
      <div style={{ fontFamily: F.ar, fontWeight: 700, fontSize: 34, color: C.signalLight, direction: "rtl" }}>
        وهبعتلك الـ <span style={{ fontFamily: F.head }}>skill</span>
      </div>
    </div>
  </AbsoluteFill>
);
