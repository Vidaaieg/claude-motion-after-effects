import React from "react";
import { AbsoluteFill, interpolate, random } from "remotion";
import { C, F, ease, pop, BRAND } from "./ui";

/* 9 motion-design scenes in the style of the reference, all drawn in code (SVG/CSS).
   Each gets f = local frame, w/h = screen size. */
export const OR = "#FF5E1A"; // reference-style hot orange (Claude family)
export const BL = "#1F3BFF"; // electric blue
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type P = { f: number; w: number; h: number };

/* small mono corner labels on every scene (motion-reel look) */
export const Corners: React.FC<{ n: number; dark?: boolean }> = ({ n, dark = true }) => {
  const col = dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)";
  const s = { position: "absolute" as const, fontFamily: F.mono, fontSize: 11, letterSpacing: 1.5, color: col };
  return (
    <>
      <div style={{ ...s, left: 18, top: 14 }}>● CLAUDE CODE — MOTION REEL 2026</div>
      <div style={{ ...s, right: 18, top: 14 }}>REMOTION · 60FPS</div>
      <div style={{ ...s, left: 18, bottom: 12 }}>SC.{String(n).padStart(2, "0")}</div>
      <div style={{ ...s, right: 18, bottom: 12 }}>{BRAND.name}</div>
    </>
  );
};

/* 1. dark grid, a spark stretches into a scan line */
export const Scan: React.FC<P> = ({ f, w, h }) => {
  const grow = ease(f, 6, 26);
  const lw = 6 + grow * (w * 0.96);
  const lh = interpolate(f, [0, 6, 26], [4, 26, 3], CL);
  return (
    <AbsoluteFill style={{ background: "#0A1024" }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(140,155,255,0.35) 1.2px, transparent 1.4px)", backgroundSize: "36px 36px", opacity: 0.8 }} />
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(140,155,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(140,155,255,0.07) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
      <div style={{ position: "absolute", left: w / 2 - lw / 2, top: h / 2 - lh / 2, width: lw, height: lh, borderRadius: lh, background: OR, boxShadow: `0 0 22px ${OR}, 0 0 60px rgba(255,94,26,0.7)` }} />
      <div style={{ position: "absolute", width: "100%", top: h / 2 + 22, textAlign: "center", fontFamily: F.mono, fontSize: 12, letterSpacing: 3, color: "rgba(255,255,255,0.7)", opacity: ease(f, 18, 26) }}>
        motion / render 001 — written by claude
      </div>
      <Corners n={1} />
    </AbsoluteFill>
  );
};

/* 2. kinetic type: CLAUDE. / motion designer on orange */
export const Title: React.FC<P> = ({ f, w, h }) => {
  const letters = "CLAUDE.".split("");
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 25% 40%, #FFD3A8 0%, #FF8A3D 30%, ${OR} 70%)`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", overflow: "hidden", height: 170 }}>
        {letters.map((l, i) => {
          const e = ease(f, 2 + i * 2, 12 + i * 2);
          return (
            <span key={i} style={{ fontFamily: F.head, fontWeight: 700, fontSize: 168, color: "#0E0F1A", lineHeight: "170px", transform: `translateY(${(1 - e) * 170}px)`, letterSpacing: -6 }}>
              {l}
            </span>
          );
        })}
      </div>
      <div style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 44, color: "#2A1408", marginTop: -14, marginLeft: 220, opacity: ease(f, 18, 28), transform: `translateX(${(1 - ease(f, 18, 30)) * 40}px)` }}>
        motion designer
      </div>
      <Corners n={2} dark={false} />
    </AbsoluteFill>
  );
};

/* 3. blue tile grid grows into an orange/pink isometric wave with a glass orb */
export const Wave: React.FC<P> = ({ f, w, h }) => {
  const N = 15;
  const a = 25;
  const b = 12.5;
  const amp = ease(f, 8, 30);
  const col = ease(f, 10, 28);
  const cx = w / 2;
  const cy = h / 2 - N * b + 40;
  const prisms: React.ReactElement[] = [];
  for (let s = 0; s < 2 * N - 1; s++) {
    for (let i = 0; i < N; i++) {
      const j = s - i;
      if (j < 0 || j >= N) continue;
      const d = Math.hypot(i - N / 2, j - N / 2);
      const hh = 6 + amp * (34 + 30 * Math.sin(d * 0.75 - f * 0.22));
      const x = cx + (i - j) * a;
      const y = cy + (i + j) * b - hh;
      const t = Math.max(0, Math.min(1, hh / 90));
      const top = col < 0.5 ? BL : `hsl(${(378 - t * 48) % 360}, 100%, ${interpolate(t, [0, 1], [56, 70])}%)`;
      const topC = col < 0.5 ? `rgba(60,90,255,${0.5 + t})` : top;
      prisms.push(
        <g key={`${i}-${j}`}>
          <polygon points={`${x - a},${y + b} ${x},${y + 2 * b} ${x},${y + 2 * b + hh} ${x - a},${y + b + hh}`} fill={col < 0.5 ? "#0B1A80" : "#7A1E3A"} />
          <polygon points={`${x + a},${y + b} ${x},${y + 2 * b} ${x},${y + 2 * b + hh} ${x + a},${y + b + hh}`} fill={col < 0.5 ? "#0A1260" : "#4A1030"} />
          <polygon points={`${x},${y} ${x + a},${y + b} ${x},${y + 2 * b} ${x - a},${y + b}`} fill={topC} stroke="rgba(0,0,0,0.25)" strokeWidth={0.6} />
        </g>,
      );
    }
  }
  const orbY = h / 2 - 70 + Math.sin(f * 0.15) * 8;
  const orb = ease(f, 18, 32);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #1A1030 0%, #07060C 75%)" }}>
      <svg width={w} height={h} style={{ position: "absolute" }}>
        {prisms}
        <g opacity={orb} transform={`translate(${w / 2} ${orbY})`}>
          <ellipse rx={88} ry={22} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth={2} transform={`rotate(${-14 + f * 0.6})`} />
          <defs>
            <radialGradient id="orb" cx="35%" cy="30%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#BFD8FF" stopOpacity={0.85} />
              <stop offset="100%" stopColor="#3A5BFF" stopOpacity={0.55} />
            </radialGradient>
          </defs>
          <circle r={46} fill="url(#orb)" />
          <circle r={46} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={1.5} />
        </g>
      </svg>
      <Corners n={3} />
    </AbsoluteFill>
  );
};

/* 4. EVERY (punch) → SINGLE (scrolling rows on blue) → orange wipe */
export const Every: React.FC<P> = ({ f }) => {
  const s = 0.82 + 0.18 * pop(f, 30);
  return (
    <AbsoluteFill style={{ background: "#E6EDF3", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 210, color: "#0E0F1A", transform: `scale(${s})`, letterSpacing: -8 }}>EVERY</div>
      <Corners n={4} dark={false} />
    </AbsoluteFill>
  );
};
export const Single: React.FC<P> = ({ f, w }) => (
  <AbsoluteFill style={{ background: `linear-gradient(135deg, ${BL}, #3FA9FF)`, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
    {[-2, -1, 0, 1, 2].map((r) => (
      <div
        key={r}
        style={{
          position: "absolute",
          top: `calc(50% + ${r * 96 - 48}px)`,
          whiteSpace: "nowrap",
          fontFamily: F.head,
          fontWeight: 700,
          fontSize: 96,
          lineHeight: "96px",
          color: r === 0 ? C.white : "transparent",
          WebkitTextStroke: r === 0 ? "0" : "2px rgba(255,255,255,0.45)",
          transform: `translateX(${(r % 2 === 0 ? -1 : 1) * f * 14 - (r === 0 ? 0 : 200)}px)`,
          left: r === 0 ? undefined : -100,
        }}
      >
        {r === 0 ? "SINGLE" : "SINGLE SINGLE SINGLE SINGLE SINGLE"}
      </div>
    ))}
    <div style={{ position: "absolute", left: -w + ease(f, 10, 18) * w * 2.2, top: 0, bottom: 0, width: w, background: OR }} />
    <Corners n={4} />
  </AbsoluteFill>
);

/* 5. dashboard: +312% counter, donut, bars */
export const Dash: React.FC<P> = ({ f }) => {
  const k = ease(f, 0, 34);
  const pct = Math.round(interpolate(k, [0, 1], [148, 312]));
  const donut = interpolate(k, [0, 1], [12, 78]);
  const bars = [22, 30, 26, 38, 34, 48, 44, 58, 54, 70, 66, 88];
  const R = 46;
  const circ = 2 * Math.PI * R;
  return (
    <AbsoluteFill style={{ background: "#F2F4F7", padding: "60px 64px", fontFamily: F.head, color: "#0E0F1A", justifyContent: "center" }}>
      <div style={{ fontFamily: F.mono, fontSize: 12, letterSpacing: 2, color: "#6B7080" }}>ENGAGEMENT · LAST 30 DAYS</div>
      <div style={{ fontSize: 110, fontWeight: 700, letterSpacing: -4, lineHeight: 1.05 }}>
        +{pct}
        <span style={{ color: OR }}>%</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 40, marginTop: 30 }}>
        <svg width={120} height={120} viewBox="-60 -60 120 120">
          <circle r={R} fill="none" stroke="#E0E3EA" strokeWidth={12} />
          <circle r={R} fill="none" stroke={OR} strokeWidth={12} strokeDasharray={`${(donut / 100) * circ} ${circ}`} transform="rotate(-90)" strokeLinecap="round" />
          <text textAnchor="middle" dy={9} fontSize={26} fontWeight={700} fontFamily={F.head}>
            {Math.round(donut)}%
          </text>
        </svg>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 200, position: "relative" }}>
          {bars.map((v, i) => {
            const e = ease(f, i * 1.5, 14 + i * 1.5);
            return <div key={i} style={{ width: 26, height: v * 2.2 * e, background: i === bars.length - 1 ? OR : "#0E0F1A", borderRadius: 3 }} />;
          })}
          <svg width={12 * 38} height={200} style={{ position: "absolute", left: 0, bottom: 0 }}>
            <polyline
              points={bars.map((v, i) => `${i * 38 + 13},${200 - v * 2.2 - 16}`).join(" ")}
              fill="none"
              stroke={BL}
              strokeWidth={3}
              strokeDasharray={1200}
              strokeDashoffset={1200 * (1 - ease(f, 8, 36))}
            />
          </svg>
        </div>
      </div>
      <Corners n={5} dark={false} />
    </AbsoluteFill>
  );
};

/* 6. particles stream → ring → radial burst */
export const Particles: React.FC<P> = ({ f, w, h }) => {
  const N = 420;
  const toRing = ease(f, 8, 26);
  const burst = ease(f, 32, 54);
  const cx = w / 2;
  const cy = h / 2;
  const els: React.ReactElement[] = [];
  for (let i = 0; i < N; i++) {
    const th = random(`t${i}`) * Math.PI * 2;
    const sx = ((random(`x${i}`) * 1.4 - 0.2) * w + f * 9 * (0.5 + random(`v${i}`))) % (w * 1.2);
    const sy = random(`y${i}`) * h;
    const rr = 150 + random(`r${i}`) * 30;
    const rx = cx + Math.cos(th) * rr;
    const ry = cy + Math.sin(th) * rr * 0.92;
    const x = interpolate(toRing, [0, 1], [sx, rx]);
    const y = interpolate(toRing, [0, 1], [sy, ry]);
    const len = interpolate(burst, [0, 1], [6, 40 + random(`l${i}`) * 170]);
    const r0 = rr * (1 - burst * 0.75);
    const x0 = burst > 0 ? cx + Math.cos(th) * r0 : x - 8;
    const y0 = burst > 0 ? cy + Math.sin(th) * r0 * 0.92 : y;
    const x1 = burst > 0 ? cx + Math.cos(th) * (r0 + len) : x;
    const y1 = burst > 0 ? cy + Math.sin(th) * (r0 + len) * 0.92 : y;
    const hue = random(`c${i}`);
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

/* 7. product UI: render queue card, cursor clicks Render → Done */
export const Ui: React.FC<P> = ({ f, w, h }) => {
  const card = pop(f, 30, 0);
  const t1 = f > 12;
  const t2 = f > 20;
  const cx = interpolate(f, [14, 30], [w * 0.8, w / 2 + 40], { ...CL, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const cy = interpolate(f, [14, 30], [h * 0.9, h / 2 + 78], { ...CL, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const clicked = f > 32;
  const Tog: React.FC<{ on: boolean }> = ({ on }) => (
    <div style={{ width: 40, height: 22, borderRadius: 11, background: on ? OR : "#D5D8E0", position: "relative" }}>
      <div style={{ position: "absolute", top: 2, left: on ? 20 : 2, width: 18, height: 18, borderRadius: 9, background: "#fff" }} />
    </div>
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #3D5BFF 0%, ${BL} 45%, #0A1A9A 100%)`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 340, background: "#fff", borderRadius: 16, padding: 22, transform: `scale(${card})`, boxShadow: "0 30px 80px rgba(0,0,30,0.5)", fontFamily: F.body }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 18, color: "#0E0F1A" }}>
          Render queue <span style={{ fontFamily: F.mono, fontSize: 11, color: "#8A8FA0", fontWeight: 400 }}>1 job</span>
        </div>
        {[
          ["Motion blur", t1],
          ["60 fps", t2],
        ].map(([l, on]) => (
          <div key={String(l)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, fontSize: 15, color: "#3D3F4D" }}>
            {l}
            <Tog on={Boolean(on)} />
          </div>
        ))}
        <div style={{ marginTop: 20, height: 46, borderRadius: 10, background: clicked ? OR : "#0E0F1A", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16, transform: `scale(${f > 30 && f < 34 ? 0.95 : 1})` }}>
          {clicked ? "Done ✓" : "Render →"}
        </div>
      </div>
      <svg width={26} height={30} viewBox="0 0 26 30" style={{ position: "absolute", left: cx, top: cy }}>
        <path d="M2 2 L2 24 L8 18 L13 28 L17 26 L12 16 L21 16 Z" fill="#fff" stroke="#000" strokeWidth={1.6} />
      </svg>
      <Corners n={7} />
    </AbsoluteFill>
  );
};

/* 8. metaballs on orange: blobs orbit, then merge into one (goo filter) */
export const Blobs: React.FC<P> = ({ f, w, h }) => {
  const merge = ease(f, 14, 40);
  const n = 7;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #FF8A3D 0%, ${OR} 60%, #E0440A 100%)` }}>
      <svg width={w} height={h}>
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation={10} result="b" />
            <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
          </filter>
        </defs>
        <ellipse cx={w / 2} cy={h / 2} rx={170 - merge * 60} ry={150 - merge * 50} fill="none" stroke="rgba(14,15,26,0.6)" strokeWidth={1.5} />
        <g filter="url(#goo)">
          {Array.from({ length: n }).map((_, i) => {
            const th = (i / n) * Math.PI * 2 + f * 0.06;
            const rr = (110 - merge * 80) * (0.8 + 0.3 * Math.sin(i * 1.7 + f * 0.1));
            return <circle key={i} cx={w / 2 + Math.cos(th) * rr} cy={h / 2 + Math.sin(th) * rr} r={22 + 10 * Math.sin(i * 2.3)} fill="#0E0F1A" />;
          })}
          <circle cx={w / 2} cy={h / 2} r={18 + merge * 34} fill="#0E0F1A" />
        </g>
      </svg>
      <Corners n={8} dark={false} />
    </AbsoluteFill>
  );
};

/* 9. end logo: dot + Claude wordmark (text) on black */
export const Logo: React.FC<P> = ({ f }) => {
  const e = ease(f, 6, 20);
  return (
    <AbsoluteFill style={{ background: "#05060B", alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: e, transform: `scale(${0.9 + 0.1 * e})` }}>
        <div style={{ width: 26, height: 26, borderRadius: 13, background: OR, boxShadow: `0 0 24px ${OR}`, transform: `scale(${pop(f, 30, 0)})` }} />
        <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 120, color: "#fff", letterSpacing: -4 }}>Claude</div>
      </div>
      <Corners n={9} />
    </AbsoluteFill>
  );
};

/* CTA on the laptop: comment موشن */
export const Cta: React.FC<P> = ({ f }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #1A2470 0%, ${C.ink} 70%)`, alignItems: "center", justifyContent: "center", gap: 16 }}>
    <div style={{ fontFamily: F.ar, fontSize: 40, color: C.white, direction: "rtl" }}>اكتب في الكومنتات</div>
    <div style={{ transform: `scale(${pop(f, 30, 2)})`, padding: "6px 50px", border: `4px solid ${C.signal}`, borderRadius: 18, background: "rgba(42,68,224,0.25)", fontFamily: F.ar, fontWeight: 700, fontSize: 124, color: C.white, lineHeight: 1.3 }}>موشن</div>
    <div style={{ fontFamily: F.mono, fontSize: 18, color: C.signalLight, letterSpacing: 2, opacity: ease(f, 10, 20) }}>COMMENT MOTION → SKILL</div>
  </AbsoluteFill>
);
