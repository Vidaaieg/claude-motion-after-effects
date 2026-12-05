import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, F, ClaudeMark, ease, pop } from "./ui";
import { BL, Blobs, Dash, Every, Logo, OR, Scan, Single, Title, Ui, Wave } from "./scenes";
import { Bento, Chat, Code, Equalizer, Globe, MaskWords, Morph, Odometer } from "./scenes2";
import { SkillFile, SlopVsSkill, WrongQ } from "./scenes3";
import { CtaSkill, Level, ParticlesSmooth, PixelDissolve, Ribbon, Storm } from "./scenes4";
import { Caption } from "./captions";

/* SHOWREEL (front view): 23 motion scenes, then the story (WrongQ -> Slop vs Skill -> SKILL.md -> Replay -> CTA).
   RE-TIME HERE ONLY: SCENES_V (scene order + start frame + glow colour) and CAPS_V (voice-over caption lines).
   [word] in a caption = boxed in the accent colour. */
export const FPS = 30;
export const TOTAL = 1254;

/* AUDIO (optional): drop your own files in public/ and put their names here. null = silent. */
const MUSIC: string | null = null; // e.g. "music.mp3"
const WHOOSH: string | null = null; // e.g. "whoosh.mp3" (plays 3 frames before every cut)
const HIT: string | null = null; // e.g. "pop.wav" (the WRONG QUESTION slam)

type SC = React.FC<{ f: number; w: number; h: number }>;
type S = { from: number; C: SC; glow: string };

const PW = 1000;
const PH = 1180;
const PX = 40;
const PY = 360;
const VW = 760;
const VH = Math.round((VW * PH) / PW);
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* the showcase scenes, replayed inside the player at the end */
const SHOW: SC[] = [Scan, Title, MaskWords, Wave, Ribbon, Globe, Single, Odometer, Dash, PixelDissolve, Bento, ParticlesSmooth, Level, Equalizer, Code, Ui, Chat, Morph, Blobs, Storm, WrongQ, SlopVsSkill, SkillFile, Logo];

/* 21. recursive ending: the reel shrinks into a player window and replays itself fast */
const Replay: SC = ({ f, w, h }) => {
  const shrink = ease(f, 0, 16);
  const pw = w - 90;
  const ph = Math.round((pw * VH) / VW);
  const iw = interpolate(shrink, [0, 1], [w, pw]);
  const ih = interpolate(shrink, [0, 1], [h, ph]);
  const top = interpolate(shrink, [0, 1], [0, 120]);
  const left = (w - iw) / 2;
  const chrome = ease(f, 10, 20);
  // before the shrink ends keep showing the Logo frame, then fast-replay every scene (4 frames each)
  const k = f < 16 ? SHOW.length - 1 : Math.floor((f - 16) / 4) % SHOW.length;
  const Inner = SHOW[k];
  const innerF = f < 16 ? 30 + f : 14 + ((f - 16) % 4) * 3;
  const prog = interpolate(f, [16, 16 + SHOW.length * 4], [0, 1], CL);
  const secs = Math.floor(prog * 42);
  const badge = pop(f, 30, 60);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #1A2470 0%, #05060F 75%)" }}>
      {/* player chrome */}
      <div style={{ position: "absolute", left: 45 - 14, top: 120 - 62, width: pw + 28, height: ph + 62 + 84, borderRadius: 24, background: "#0F1222", border: "2px solid rgba(140,155,255,0.3)", opacity: chrome, boxShadow: "0 30px 90px rgba(0,0,0,0.6)" }}>
        <div style={{ height: 62, display: "flex", alignItems: "center", gap: 12, padding: "0 20px" }}>
          <svg width={22} height={22} viewBox="0 0 24 24">
            <path d="M6 4 L20 12 L6 20 Z" fill={C.white} />
          </svg>
          <div style={{ fontFamily: F.mono, fontSize: 20, color: C.white }}>showreel.mp4</div>
          <div style={{ marginLeft: "auto", fontFamily: F.mono, fontSize: 18, color: C.signalLight }}>made with SKILL.md</div>
        </div>
        <div style={{ position: "absolute", left: 20, right: 20, bottom: 44, height: 8, borderRadius: 4, background: "rgba(255,255,255,0.15)" }}>
          <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: C.signal }} />
          <div style={{ position: "absolute", left: `calc(${prog * 100}% - 9px)`, top: -5, width: 18, height: 18, borderRadius: 9, background: C.white }} />
        </div>
        <div style={{ position: "absolute", left: 20, bottom: 10, fontFamily: F.mono, fontSize: 18, color: C.muted }}>
          00:{String(secs).padStart(2, "0")} / 00:42
        </div>
      </div>
      {/* the reel inside the player */}
      <div style={{ position: "absolute", left, top, width: iw, height: ih, overflow: "hidden", borderRadius: interpolate(shrink, [0, 1], [0, 14]) }}>
        <div style={{ width: VW, height: VH, transform: `scale(${iw / VW})`, transformOrigin: "0 0", position: "relative" }}>
          <Inner f={innerF} w={VW} h={VH} />
        </div>
      </div>
      {/* stamp */}
      <div style={{ position: "absolute", right: 56, top: 52, display: "flex", alignItems: "center", gap: 10, padding: "10px 18px", borderRadius: 14, background: OR, transform: `scale(${badge}) rotate(6deg)`, boxShadow: "0 12px 30px rgba(0,0,0,0.45)" }}>
        <ClaudeMark size={34} />
        <div style={{ fontFamily: F.ar, fontWeight: 700, fontSize: 34, color: C.white, direction: "rtl" }}>
          نفس الـ <span style={{ fontFamily: F.head }}>skill</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SCENES_V: S[] = [
  { from: 0, C: Scan, glow: BL },
  { from: 36, C: Title, glow: OR },
  { from: 76, C: MaskWords, glow: OR },
  { from: 116, C: Wave, glow: "#FF5FA0" },
  { from: 160, C: Ribbon, glow: OR },
  { from: 210, C: Globe, glow: BL },
  { from: 254, C: Every, glow: "#DDE6EE" },
  { from: 268, C: Single, glow: BL },
  { from: 294, C: Odometer, glow: "#E8EEF3" },
  { from: 334, C: Dash, glow: "#E8EEF3" },
  { from: 378, C: PixelDissolve, glow: OR },
  { from: 408, C: Bento, glow: OR },
  { from: 450, C: ParticlesSmooth, glow: "#8C9BFF" },
  { from: 494, C: Level, glow: OR },
  { from: 538, C: Equalizer, glow: BL },
  { from: 578, C: Code, glow: OR },
  { from: 624, C: Ui, glow: BL },
  { from: 668, C: Chat, glow: "#E8EEF3" },
  { from: 714, C: Morph, glow: BL },
  { from: 754, C: Blobs, glow: OR },
  { from: 794, C: Storm, glow: "#8CB4FF" },
  { from: 848, C: Logo, glow: "#FFFFFF" },
  { from: 884, C: WrongQ, glow: "#FF2E3F" },
  { from: 944, C: SlopVsSkill, glow: BL },
  { from: 1010, C: SkillFile, glow: BL },
  { from: 1080, C: Replay, glow: C.signal },
  { from: 1170, C: CtaSkill, glow: C.signal },
];

const CAPS_V: { from: number; text: string }[] = [
  { from: 0, text: "ده مش [After Effects]… ده code كتبه Claude" },
  { from: 160, text: "الـ [3D]، والـ typography، والـ charts…" },
  { from: 450, text: "الـ particles، والـ UI، والـ shapes… [كله code]" },
  { from: 714, text: "بكتبله اللي عايزه بالكلام، وهو يطلّع الـ [motion]" },
  { from: 884, text: "الكل بيسأل: الـ [prompt] إيه؟" },
  { from: 908, text: "[سؤال غلط]" },
  { from: 944, text: "اطلب [motion] عادي… هيطلعلك [slop]" },
  { from: 1010, text: "الفرق كله في الـ [skill]" },
  { from: 1080, text: "والفيديو ده نفسه؟ اتعمل بنفس الـ [skill]" },
  { from: 1170, text: "اكتب [موشن] وهبعتلك الـ [skill]" },
];

const idx = (g: number, l: { from: number }[]) => {
  let i = 0;
  l.forEach((x, k) => {
    if (g >= x.from) i = k;
  });
  return i;
};

export const Showreel: React.FC = () => {
  const g = useCurrentFrame();
  const si = idx(g, SCENES_V);
  const sc = SCENES_V[si];
  const lf = g - sc.from;
  const ci = idx(g, CAPS_V);
  const next = CAPS_V[ci + 1]?.from ?? TOTAL;
  const app = interpolate(lf, [0, 7], [0, 1], { ...CL, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const isReplay = sc.C === Replay;
  const scale = isReplay ? 1 : 0.94 + 0.06 * app;
  const blur = isReplay ? 0 : (1 - app) * 10;
  const flash = isReplay ? 0 : interpolate(lf, [0, 4], [0.35, 0], CL);
  return (
    <AbsoluteFill style={{ background: "#07070B", overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 62% 36% at 50% 50%, ${sc.glow}66 0%, transparent 72%)` }} />
      <div style={{ position: "absolute", left: PX, top: PY, width: PW, height: PH, borderRadius: 36, overflow: "hidden", transform: `scale(${scale})`, filter: `blur(${blur}px)`, boxShadow: "0 0 0 2px rgba(255,255,255,0.08), 0 40px 120px rgba(0,0,0,0.6)" }}>
        <div style={{ width: VW, height: VH, transform: `scale(${PW / VW})`, transformOrigin: "0 0", position: "relative" }}>
          <sc.C f={lf} w={VW} h={VH} />
        </div>
        <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      </div>
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
        <ClaudeMark size={96} />
        <div style={{ lineHeight: 1.05 }}>
          <div style={{ fontFamily: F.head, fontWeight: 700, fontSize: 56, color: C.white }}>Claude Code</div>
          <div style={{ fontFamily: F.ar, fontWeight: 700, fontSize: 44, color: C.white, direction: "rtl" }}>
            بقى <span style={{ fontFamily: F.head }}>motion designer</span>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1540, bottom: 0, background: "linear-gradient(180deg, rgba(7,7,11,0) 0%, rgba(7,7,11,0.85) 25%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 40 }}>
        <Caption key={ci} text={CAPS_V[ci].text} f={g - CAPS_V[ci].from} dur={next - CAPS_V[ci].from} />
      </div>
      {WHOOSH && SCENES_V.slice(1).map((s, i) => (
        <Sequence key={i} from={s.from - 3} durationInFrames={25}>
          <Audio src={staticFile(WHOOSH)} volume={0.16} />
        </Sequence>
      ))}
      {/* the WRONG QUESTION hit */}
      {HIT && (
        <Sequence from={884 + 24} durationInFrames={20}>
          <Audio src={staticFile(HIT)} volume={0.5} />
        </Sequence>
      )}
      {MUSIC && <Audio src={staticFile(MUSIC)} volume={(f) => interpolate(f, [0, 10, TOTAL - 30, TOTAL], [0, 0.35, 0.35, 0], CL)} />}
    </AbsoluteFill>
  );
};
