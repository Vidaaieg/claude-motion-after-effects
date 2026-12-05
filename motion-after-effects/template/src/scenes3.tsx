import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, F, ClaudeMark, ease, pop } from "./ui";
import { BL, Corners, OR } from "./scenes";

/* Story scenes. Contract: ({f, w, h}), f = local frame. */
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type P = { f: number; w: number; h: number };
const RED = "#E0182D";

/* 18. "PROMPT?" types in, then a red slam: سؤال غلط */
export const WrongQ: React.FC<P> = ({ f, w, h }) => {
  const word = "PROMPT?";
  const typed = Math.min(word.length, Math.floor(f / 2.6));
  const HIT = 24;
  const hit = f >= HIT;
  const lf = f - HIT;
  const shake = hit ? interpolate(lf, [0, 12], [18, 0], CL) : 0;
  const sx = Math.sin(f * 2.7) * shake;
  const sy = Math.cos(f * 3.3) * shake * 0.6;
  const flash = hit ? interpolate(lf, [0, 6], [0.9, 0], CL) : 0;
  const strike = ease(lf, 0, 6);
  const slam = hit ? interpolate(pop(lf, 30, 1), [0, 1], [2.3, 1]) : 0;
  const slamO = hit ? interpolate(lf, [1, 4], [0, 1], CL) : 0;
  const cursor = !hit && Math.floor(f / 6) % 2 === 0;
  return (
    <AbsoluteFill style={{ background: hit ? `radial-gradient(circle at 50% 45%, #FF2E3F 0%, #8A0716 75%)` : `radial-gradient(circle at 50% 45%, ${OR} 0%, #7A2207 78%)` }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px)`, alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "absolute", top: h * 0.2, fontFamily: F.mono, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: "rgba(255,255,255,0.8)" }}>EVERYONE ASKS:</div>
        <div style={{ position: "absolute", top: h * 0.27, display: "flex", alignItems: "center", transform: `scale(${hit ? interpolate(lf, [0, 10], [1, 0.62], CL) : 1})`, opacity: hit ? 0.75 : 1 }}>
          <div style={{ position: "relative", fontFamily: F.head, fontWeight: 700, fontSize: 150, letterSpacing: -5, color: C.white }}>
            {word.slice(0, typed)}
            <span style={{ opacity: cursor ? 1 : 0, color: C.white }}>|</span>
            <div style={{ position: "absolute", left: -10, top: "52%", height: 14, width: `${strike * 104}%`, background: C.white, borderRadius: 7, boxShadow: "0 4px 18px rgba(0,0,0,0.35)" }} />
          </div>
        </div>
        <div style={{ position: "absolute", top: h * 0.5, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: slamO, transform: `scale(${slam}) rotate(-4deg)` }}>
          <div style={{ fontFamily: F.ar, fontWeight: 700, fontSize: 138, lineHeight: 1.25, color: C.white, direction: "rtl", textShadow: "0 10px 40px rgba(0,0,0,0.45)" }}>سؤال غلط</div>
          <div style={{ padding: "6px 22px", background: C.white, color: RED, fontFamily: F.head, fontWeight: 700, fontSize: 34, letterSpacing: 4, borderRadius: 8 }}>WRONG QUESTION.</div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      <Corners n={18} />
    </AbsoluteFill>
  );
};

/* 19. split: plain prompt = SLOP (blurry generic card deck) vs skill = crisp motion */
export const SlopVsSkill: React.FC<P> = ({ f, w, h }) => {
  const half = w / 2;
  const div = ease(f, 0, 10);
  const L = ease(f, 2, 16);
  const R = ease(f, 18, 32);
  const cards = [
    ["#7B6CF6", "#3FC7C0"],
    ["#C26BE0", "#5C8DF2"],
    ["#4FB0A6", "#8E7CF0"],
    ["#B48CE8", "#58C2D8"],
    ["#6C7BEA", "#D07AD0"],
  ];
  const bars = [
    { t: "EVERY", bg: OR, fg: C.ink },
    { t: "FRAME", bg: BL, fg: C.white },
    { t: "BY CODE", bg: C.white, fg: C.ink },
  ];
  const wave = Array.from({ length: 40 }, (_, i) => {
    const x = 26 + (i / 39) * (half - 52);
    const y = h * 0.62 + Math.sin(i * 0.45 + f * 0.25) * 34 * R;
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      {/* LEFT: slop */}
      <div style={{ position: "absolute", left: 0, top: 0, width: half, height: h, overflow: "hidden", background: "linear-gradient(180deg, #2A2B33 0%, #1A1B20 100%)", opacity: L }}>
        <div style={{ position: "absolute", top: 44, width: half, textAlign: "center", fontFamily: F.ar, fontWeight: 700, fontSize: 26, color: "rgba(255,255,255,0.6)", direction: "rtl" }}>prompt عادي</div>
        {cards.map((c, i) => {
          const a = (i - 2) * 11 * L + Math.sin(f * 0.4 + i) * 2;
          return (
            <div key={i} style={{ position: "absolute", left: half / 2 - 95, top: h * 0.26, width: 190, height: 260, borderRadius: 18, background: `linear-gradient(135deg, ${c[0]}, ${c[1]})`, transform: `translateX(${(i - 2) * 26 * L}px) rotate(${a}deg)`, transformOrigin: "50% 120%", filter: "blur(3.5px) saturate(0.7)", opacity: 0.85, boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}>
              <div style={{ position: "absolute", inset: 40, borderRadius: "50%", background: "rgba(255,255,255,0.35)" }} />
            </div>
          );
        })}
        <div style={{ position: "absolute", top: h * 0.68, width: half, textAlign: "center", fontFamily: F.head, fontWeight: 700, fontSize: 104, letterSpacing: -3, color: "#B9BB8A", textShadow: `${Math.sin(f) * 5}px 0 rgba(255,0,80,0.55), ${-Math.sin(f) * 5}px 0 rgba(0,200,255,0.55)` }}>SLOP</div>
      </div>
      {/* RIGHT: skill */}
      <div style={{ position: "absolute", left: half, top: 0, width: half, height: h, overflow: "hidden", background: "radial-gradient(circle at 50% 40%, #16206A 0%, #07091A 80%)", opacity: R }}>
        <div style={{ position: "absolute", top: 44, width: half, textAlign: "center", fontFamily: F.mono, fontSize: 22, letterSpacing: 3, color: C.signalLight }}>+ SKILL</div>
        {bars.map((b, i) => {
          const e = ease(f, 20 + i * 4, 30 + i * 4);
          return (
            <div key={i} style={{ position: "absolute", left: 26, top: h * 0.2 + i * 74, width: half - 52, height: 64, overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: b.bg, transform: `translateX(${(i % 2 ? 1 : -1) * (1 - e) * half}px)` }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.head, fontWeight: 700, fontSize: 44, letterSpacing: -1, color: b.fg, transform: `translateY(${(1 - e) * 64}px)` }}>{b.t}</div>
            </div>
          );
        })}
        <svg width={half} height={h} style={{ position: "absolute", inset: 0 }}>
          <path d={wave} fill="none" stroke={OR} strokeWidth={6} strokeLinecap="round" />
          <circle cx={26 + ((f * 6) % (half - 52))} cy={h * 0.62 + Math.sin(((f * 6) % (half - 52)) / (half - 52) * 39 * 0.45 + f * 0.25) * 34 * R} r={10} fill={C.white} style={{ filter: `drop-shadow(0 0 10px ${C.white})` }} />
        </svg>
        <div style={{ position: "absolute", top: h * 0.68, width: half, textAlign: "center", fontFamily: F.head, fontWeight: 700, fontSize: 96, letterSpacing: -3, color: C.white }}>MOTION</div>
      </div>
      {/* divider + VS */}
      <div style={{ position: "absolute", left: half - 2, top: 0, width: 4, height: h * div, background: C.white }} />
      <div style={{ position: "absolute", left: half - 44, top: h / 2 - 44, width: 88, height: 88, borderRadius: 44, background: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.head, fontWeight: 700, fontSize: 36, color: C.ink, transform: `scale(${pop(f, 30, 8)})` }}>VS</div>
      <Corners n={19} />
    </AbsoluteFill>
  );
};

/* 20. the skill file: SKILL.md opens and ticks off what it teaches Claude */
export const SkillFile: React.FC<P> = ({ f, w, h }) => {
  const items = ["Style rules (no AI look)", "Kinetic typography", "3D waves + glass", "Data dashboards", "Particles + metaballs", "Product UI clicks", "Voice-over sync", "Render 1080×1920"];
  const win = pop(f, 30, 0);
  const x0 = 50;
  const W = w - 100;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1A2470 0%, #07091A 75%)" }}>
      <div style={{ position: "absolute", left: x0, top: 70, width: W, height: h - 200, borderRadius: 22, background: "#0F1222", border: "2px solid rgba(140,155,255,0.25)", boxShadow: "0 30px 80px rgba(0,0,0,0.5)", overflow: "hidden", transform: `scale(${0.9 + 0.1 * win})`, opacity: win }}>
        {/* title bar */}
        <div style={{ height: 58, display: "flex", alignItems: "center", gap: 10, padding: "0 20px", background: "#161A30", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />
          ))}
          <div style={{ marginLeft: 16, padding: "6px 14px", borderRadius: 8, background: "#0F1222", fontFamily: F.mono, fontSize: 20, color: C.white }}>SKILL.md</div>
          <div style={{ marginLeft: "auto", padding: "4px 12px", borderRadius: 8, background: C.signal, fontFamily: F.mono, fontWeight: 700, fontSize: 18, color: C.white, transform: `scale(${pop(f, 30, 6)})` }}>v1.0</div>
        </div>
        <div style={{ padding: "22px 28px", fontFamily: F.mono, fontSize: 21, color: C.muted, lineHeight: 1.5, opacity: ease(f, 4, 10) }}>
          <div>---</div>
          <div>
            name: <span style={{ color: OR }}>motion-after-effects</span>
          </div>
          <div>---</div>
        </div>
        <div style={{ padding: "0 28px", display: "flex", flexDirection: "column", gap: 13 }}>
          {items.map((t, i) => {
            const d = 10 + i * 5;
            const a = ease(f, d, d + 5);
            const chk = ease(f, d + 3, d + 7);
            return (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 16, opacity: a, transform: `translateX(${(1 - a) * 30}px)` }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, border: `3px solid ${chk > 0.5 ? C.signal : "rgba(255,255,255,0.3)"}`, background: chk > 0.5 ? C.signal : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width={22} height={22} viewBox="0 0 24 24">
                    <path d="M4 12.5 L10 18 L20 6" fill="none" stroke={C.white} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={30} strokeDashoffset={30 * (1 - chk)} />
                  </svg>
                </div>
                <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 30, color: C.white }}>{t}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 40, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, opacity: ease(f, 50, 60), transform: `translateY(${(1 - ease(f, 50, 60)) * 20}px)` }}>
        <ClaudeMark size={44} />
        <div style={{ fontFamily: F.ar, fontWeight: 700, fontSize: 44, color: C.white, direction: "rtl" }}>
          فريق موشن كامل في ملف واحد
        </div>
      </div>
      <Corners n={20} />
    </AbsoluteFill>
  );
};
