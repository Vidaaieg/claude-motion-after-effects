import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, F, ClaudeMark, Loop, ease, pop } from "./ui";
import { BL, Corners, OR } from "./scenes";

/* 8 more scenes in the same motion-reel style. Contract: ({f, w, h}), f = local frame. */
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type P = { f: number; w: number; h: number };

/* 10. masked word bands: NO / AFTER / EFFECTS. wipe in from alternating sides */
export const MaskWords: React.FC<P> = ({ f, w, h }) => {
  const rows = [
    { t: "NO", bg: OR, fg: "#0E0F1A" },
    { t: "AFTER", bg: BL, fg: "#FFFFFF" },
    { t: "EFFECTS.", bg: "#0E0F1A", fg: "#FFFFFF" },
  ];
  const bh = h / 3;
  return (
    <AbsoluteFill style={{ background: "#E6EDF3" }}>
      {rows.map((r, i) => {
        const e = ease(f, i * 4, 12 + i * 4);
        const dir = i % 2 === 0 ? -1 : 1;
        const te = ease(f, 6 + i * 4, 18 + i * 4);
        return (
          <div key={i} style={{ position: "absolute", top: i * bh, left: 0, width: w, height: bh, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: r.bg, transform: `translateX(${dir * (1 - e) * w}px)` }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.head, fontWeight: 700, fontSize: Math.min(bh * 0.62, w / (r.t.length * 0.62)), letterSpacing: -6, color: r.fg, transform: `translateY(${(1 - te) * bh}px)` }}>
              {r.t}
            </div>
          </div>
        );
      })}
      <Corners n={10} dark={false} />
    </AbsoluteFill>
  );
};

/* 11. rotating dot globe + orbit satellite */
export const Globe: React.FC<P> = ({ f, w, h }) => {
  const R = Math.min(w, h) * 0.34;
  const rot = f * 0.035;
  const tilt = 0.35;
  const cx = w / 2;
  const cy = h / 2;
  const dots: React.ReactElement[] = [];
  for (let lat = -80; lat <= 80; lat += 10) {
    const la = (lat * Math.PI) / 180;
    const step = 360 / Math.max(6, Math.round(36 * Math.cos(la)));
    for (let lon = 0; lon < 360; lon += step) {
      const lo = (lon * Math.PI) / 180 + rot;
      const x = R * Math.cos(la) * Math.sin(lo);
      const z0 = R * Math.cos(la) * Math.cos(lo);
      const y0 = R * Math.sin(la);
      const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
      const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
      const front = z > 0;
      dots.push(<circle key={`${lat}-${lon}`} cx={cx + x} cy={cy - y} r={front ? 2.6 : 1.6} fill={front ? (Math.abs(lat - 20) < 6 ? OR : "#DDE3FF") : "rgba(140,155,255,0.25)"} />);
    }
  }
  const sa = f * 0.09;
  const sx = cx + Math.cos(sa) * R * 1.35;
  const sy = cy + Math.sin(sa) * R * 0.38;
  const g = ease(f, 0, 14);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #142060 0%, #050816 70%)" }}>
      <svg width={w} height={h} style={{ opacity: g, transform: `scale(${0.85 + 0.15 * g})` }}>
        <circle cx={cx} cy={cy} r={R} fill="rgba(31,59,255,0.12)" stroke="rgba(140,155,255,0.35)" />
        {dots}
        <ellipse cx={cx} cy={cy} rx={R * 1.35} ry={R * 0.38} fill="none" stroke="rgba(255,255,255,0.35)" strokeDasharray="4 6" />
        <circle cx={sx} cy={sy} r={9} fill={OR} style={{ filter: `drop-shadow(0 0 10px ${OR})` }} />
      </svg>
      <Corners n={11} />
    </AbsoluteFill>
  );
};

/* 12. odometer digits roll to 60 FPS */
export const Odometer: React.FC<P> = ({ f, w, h }) => {
  const digits = [6, 0];
  const size = Math.min(w * 0.3, 300);
  return (
    <AbsoluteFill style={{ background: "#F2F4F7", alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        {digits.map((d, i) => {
          const e = ease(f, i * 3, 26 + i * 3);
          const total = 20 + d;
          const pos = e * total;
          return (
            <div key={i} style={{ height: size, overflow: "hidden", fontFamily: F.head, fontWeight: 700, fontSize: size, lineHeight: `${size}px`, color: "#0E0F1A", letterSpacing: -10 }}>
              <div style={{ transform: `translateY(${-pos * size}px)` }}>
                {Array.from({ length: total + 1 }).map((_, k) => (
                  <div key={k}>{k % 10}</div>
                ))}
              </div>
            </div>
          );
        })}
        <div style={{ fontFamily: F.mono, fontSize: size * 0.2, color: OR, marginBottom: size * 0.12, marginLeft: 12, opacity: ease(f, 20, 28) }}>FPS</div>
      </div>
      <div style={{ width: ease(f, 24, 36) * w * 0.6, height: 6, background: OR, borderRadius: 3, marginTop: 20 }} />
      <Corners n={12} dark={false} />
    </AbsoluteFill>
  );
};

/* 13. bento grid tiles pop in */
export const Bento: React.FC<P> = ({ f, w, h }) => {
  const pad = 40;
  const gap = 16;
  const portrait = h > w;
  const cols = portrait ? 2 : 3;
  const rowsN = portrait ? 3 : 2;
  const tw = (w - pad * 2 - gap * (cols - 1)) / cols;
  const th = (h - pad * 2 - 30 - gap * (rowsN - 1)) / rowsN;
  const tiles: { bg: string; fg: string; body: React.ReactNode }[] = [
    { bg: "#0E0F1A", fg: "#fff", body: <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: th * 0.36 }}>+312%</div> },
    { bg: OR, fg: "#0E0F1A", body: <ClaudeMark size={th * 0.5} /> },
    {
      bg: "#fff",
      fg: "#0E0F1A",
      body: (
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: th * 0.5 }}>
          {[30, 55, 40, 75, 60, 95].map((v, i) => (
            <div key={i} style={{ width: 16, height: `${v * ease(f, 8 + i * 2, 20 + i * 2)}%`, background: i === 5 ? BL : "#0E0F1A", borderRadius: 3 }} />
          ))}
        </div>
      ),
    },
    { bg: BL, fg: "#fff", body: <div style={{ fontFamily: F.mono, fontSize: th * 0.16 }}>60 FPS · 4K</div> },
    {
      bg: "#fff",
      fg: "#0E0F1A",
      body: (
        <div style={{ width: 74, height: 40, borderRadius: 20, background: f > 22 ? OR : "#D5D8E0", position: "relative" }}>
          <div style={{ position: "absolute", top: 4, left: f > 22 ? 38 : 4, width: 32, height: 32, borderRadius: 16, background: "#fff" }} />
        </div>
      ),
    },
    { bg: "#0E0F1A", fg: "#fff", body: <Loop size={th * 0.7} /> },
  ];
  return (
    <AbsoluteFill style={{ background: "#E6EDF3" }}>
      {tiles.map((t, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const p = pop(f, 30, i * 3);
        return (
          <div key={i} style={{ position: "absolute", left: pad + c * (tw + gap), top: pad + 20 + r * (th + gap), width: tw, height: th, borderRadius: 22, background: t.bg, color: t.fg, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${p})`, boxShadow: "0 10px 30px rgba(0,0,0,0.08)" }}>
            {t.body}
          </div>
        );
      })}
      <Corners n={13} dark={false} />
    </AbsoluteFill>
  );
};

/* 14. radial equalizer */
export const Equalizer: React.FC<P> = ({ f, w, h }) => {
  const n = 72;
  const cx = w / 2;
  const cy = h / 2;
  const r0 = Math.min(w, h) * 0.18;
  const g = ease(f, 0, 10);
  return (
    <AbsoluteFill style={{ background: "#06070D" }}>
      <svg width={w} height={h}>
        {Array.from({ length: n }).map((_, i) => {
          const th = (i / n) * Math.PI * 2;
          const v = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.9 + f * 0.35) * Math.cos(i * 0.23 - f * 0.12));
          const len = g * v * Math.min(w, h) * 0.22;
          return (
            <line
              key={i}
              x1={cx + Math.cos(th) * r0}
              y1={cy + Math.sin(th) * r0}
              x2={cx + Math.cos(th) * (r0 + len)}
              y2={cy + Math.sin(th) * (r0 + len)}
              stroke={v > 0.85 ? OR : i % 2 ? "#8C9BFF" : "#fff"}
              strokeWidth={5}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx={cx} cy={cy} r={r0 * 0.78} fill={BL} />
        <path d={`M ${cx - 14} ${cy - 22} L ${cx + 24} ${cy} L ${cx - 14} ${cy + 22} Z`} fill="#fff" />
      </svg>
      <Corners n={14} />
    </AbsoluteFill>
  );
};

/* 15. code types itself, then the rendered result pops */
const CODE: [string, string][][] = [
  [["const ", "#C792EA"], ["Logo", "#82AAFF"], [" = () => {", "#C9CCDA"]],
  [["  const ", "#C792EA"], ["s", "#C9CCDA"], [" = spring", "#82AAFF"], ["({ frame })", "#C9CCDA"]],
  [["  return ", "#C792EA"], ["<Box", "#FF8A65"], [" scale", "#FFCB6B"], ["={s}", "#C9CCDA"]],
  [["    color", "#FFCB6B"], ["=", "#C9CCDA"], ['"#FF5E1A"', "#C3E88D"], [" />", "#FF8A65"]],
  [["}", "#C9CCDA"]],
];
export const Code: React.FC<P> = ({ f, w, h }) => {
  const total = CODE.flat().reduce((a, [t]) => a + t.length, 0);
  let left = Math.floor(interpolate(f, [0, 26], [0, total], CL));
  const portrait = h > w;
  const res = pop(f, 30, 28);
  return (
    <AbsoluteFill style={{ background: "#0B0C10", flexDirection: portrait ? "column" : "row", padding: 44, gap: 30 }}>
      <div style={{ flex: 1, fontFamily: F.mono, fontSize: portrait ? 30 : 22, lineHeight: 1.7, paddingTop: 20 }}>
        {CODE.map((line, li) => (
          <div key={li} style={{ display: "flex", whiteSpace: "pre" }}>
            <span style={{ color: "#3D4157", width: 40 }}>{li + 1}</span>
            {line.map(([t, c], ti) => {
              const n = Math.max(0, Math.min(t.length, left));
              left -= t.length;
              return (
                <span key={ti} style={{ color: c }}>
                  {t.slice(0, n)}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, borderRadius: 18, background: "#14161F", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #23263A" }}>
        <div style={{ width: 140, height: 140, borderRadius: 28, background: OR, transform: `scale(${res}) rotate(${(1 - res) * -90}deg)`, boxShadow: `0 0 60px rgba(255,94,26,0.6)` }} />
      </div>
      <Corners n={15} />
    </AbsoluteFill>
  );
};

/* 16. prompt → Claude reply → result (chat) */
const ASK = "اعمل logo animation للبراند بتاعي";
export const Chat: React.FC<P> = ({ f, w, h }) => {
  const n = Math.floor(interpolate(f, [0, 14], [0, ASK.length], CL));
  const typing = f > 16 && f < 24;
  const reply = pop(f, 30, 24);
  return (
    <AbsoluteFill style={{ background: "#F2F4F7", padding: 48, gap: 22, justifyContent: "center" }}>
      <div style={{ alignSelf: "flex-end", maxWidth: "80%", background: "#0E0F1A", color: "#fff", borderRadius: "26px 26px 6px 26px", padding: "18px 26px", fontFamily: F.ar, fontWeight: 700, fontSize: 34, direction: "rtl" }}>
        {ASK.slice(0, n) || " "}
      </div>
      {typing ? (
        <div style={{ alignSelf: "flex-start", display: "flex", gap: 8, background: "#fff", borderRadius: 20, padding: "16px 22px" }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: 6, background: OR, opacity: 0.4 + 0.6 * Math.abs(Math.sin(f * 0.5 + i)) }} />
          ))}
        </div>
      ) : null}
      {f >= 24 ? (
        <div style={{ alignSelf: "flex-start", width: "80%", background: "#fff", borderRadius: "26px 26px 26px 6px", padding: 22, transform: `scale(${reply})`, transformOrigin: "left bottom", boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: F.head, fontWeight: 700, fontSize: 22, color: "#0E0F1A" }}>
            <ClaudeMark size={28} /> Claude
          </div>
          <div style={{ marginTop: 14, height: h * 0.22, borderRadius: 16, background: "#0E0F1A", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ transform: `scale(${pop(f, 30, 28)}) rotate(${interpolate(f, [28, 44], [-20, 0], CL)}deg)` }}>
              <Loop size={Math.min(w * 0.4, 260)} />
            </div>
          </div>
        </div>
      ) : null}
      <Corners n={16} dark={false} />
    </AbsoluteFill>
  );
};

/* 17. shape morph with echo trails: circle → square → star → triangle */
const shapeR = (k: number, th: number) => {
  if (k === 0) return 1;
  if (k === 1) return 0.82 / Math.max(Math.abs(Math.cos(th)), Math.abs(Math.sin(th)));
  if (k === 2) return 0.62 + 0.38 * Math.cos(5 * th);
  const seg = (2 * Math.PI) / 3;
  const a = ((((th + Math.PI / 2) % seg) + seg) % seg) - seg / 2;
  return (0.5 / Math.cos(a)) * 1.25;
};
export const Morph: React.FC<P> = ({ f, w, h }) => {
  const R = Math.min(w, h) * 0.3;
  const path = (t: number) => {
    const st = Math.min(2.999, Math.max(0, t / 13));
    const k = Math.floor(st);
    const e = ease(st - k, 0.15, 0.85);
    const rot = t * 0.03;
    const pts: string[] = [];
    for (let i = 0; i < 120; i++) {
      const th = (i / 120) * Math.PI * 2;
      const r = R * (shapeR(k, th) * (1 - e) + shapeR(k + 1, th) * e);
      pts.push(`${w / 2 + Math.cos(th + rot) * r},${h / 2 + Math.sin(th + rot) * r}`);
    }
    return pts.join(" ");
  };
  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, ${BL}, #0A1A9A)` }}>
      <svg width={w} height={h}>
        {[6, 4, 2].map((d, i) => (
          <polygon key={d} points={path(f - d)} fill="none" stroke={OR} strokeWidth={3} opacity={0.25 + i * 0.2} />
        ))}
        <polygon points={path(f)} fill="#fff" />
      </svg>
      <Corners n={17} />
    </AbsoluteFill>
  );
};
