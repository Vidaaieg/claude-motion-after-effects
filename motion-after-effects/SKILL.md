---
name: motion-after-effects
description: Make "After Effects style" motion-design videos in code (Remotion + SVG/CSS, no After Effects): fast kinetic typography, isometric 3D waves, data dashboards, particle bursts, product-UI clicks, metaballs, pixel dissolves, storm + 3D gold type, and a self-replaying ending, cut every ~1.5 s, as a vertical 1080x1920 showreel. Use whenever the user asks for motion graphics, a motion reel, a showreel, an "After Effects look", kinetic type, a logo animation or a product/UI motion ad, even if they don't name the skill.
---

# motion-after-effects

A motion-designer showreel where **every frame is drawn in code** with Remotion (React). Short, punchy scenes, two loud colours, mono corner labels, and an easing curve that feels hand-keyed instead of "AI-smooth".

A working template is in `template/` (Remotion 4, React, TypeScript): a 42-second vertical showreel with 27 scenes. **Start from it; don't rebuild from scratch.**

## 1. Start a project
1. Copy `template/` (next to this file) into the user's project folder, e.g. `./my-motion`.
2. `cd my-motion && npm install` (needs Node.js 18+).
3. Ask the user for: brand name, initials, two colours (HEX), the on-screen language, the length, and what the video is about. Put the name and initials in `BRAND` in `src/ui.tsx`, the colours in `C` (`src/ui.tsx`) and `OR` / `BL` (`src/scenes.tsx`).
4. `npx tsc --noEmit`, then **render 4–6 stills and show the user before any full render**:
   `npx remotion still src/index.ts Showreel out/s_<frame>.png --frame=<frame>`. Join them into one sheet with ffmpeg `hstack` if it is installed.
5. Full render only after the user says OK: `npx remotion render src/index.ts Showreel out/Showreel.mp4`.
6. Audio is off by default. If the user has music or SFX, put the files in `public/` and set `MUSIC`, `WHOOSH`, `HIT` at the top of `src/Showreel.tsx`. Only use audio the user has the rights to.

## 2. Files
| File | What |
|---|---|
| `src/Showreel.tsx` | The composition. `SCENES_V` (scene order, start frame, glow colour) + `CAPS_V` (caption lines) = **the only place you re-time**. Also the front-view screen panel, top claim line, captions, optional audio, and the `Replay` ending scene |
| `src/scenes.tsx` | Scene library 1: Scan, Title, Wave, Every, Single, Dash, Particles, Ui, Blobs, Logo, Cta, plus `Corners` and the colours `OR` / `BL` |
| `src/scenes2.tsx` | Scene library 2: MaskWords, Globe, Odometer, Bento, Equalizer, Code, Chat, Morph |
| `src/scenes3.tsx` | Story scenes: WrongQ ("PROMPT?" → red slam), SlopVsSkill (split screen), SkillFile (a SKILL.md opening and ticking items) |
| `src/scenes4.tsx` | Ribbon (3D strip of frames), PixelDissolve, Level (bar → MAX), Storm (lightning + 3D gold type), ParticlesSmooth, CtaSkill, plus Rainbow and Stickers (spare scenes) |
| `src/captions.tsx` | Word-by-word caption, RTL, `[word]` = boxed in the accent colour |
| `src/ui.tsx` | `BRAND`, colour tokens `C`, fonts `F` (Google Fonts via `@remotion/google-fonts`), `ease`, `pop`, `ClaudeMark`, `Loop` (generic brand mark, replace with the user's logo) |

## 3. Style rules (what makes it look like After Effects, not AI)
**Timing**
- One idea per scene, **40–60 frames (1.3–2 s) at 30 fps**. Hard cuts + a 4-frame white flash + scale 0.94→1 and blur 10→0 over 7 frames on every cut.
- **Fast in, long hold.** Moves take 8–14 frames, then the scene holds and breathes. Never animate evenly across the whole scene.
- Ease = `Easing.bezier(0.22, 1, 0.36, 1)` (`ease()`). Pops = spring damping 13, stiffness 170, mass 0.7 (`pop()`).
- **Stagger by 2 frames** (letters, bars, cards). Never everything at once.
- **No dead frames:** something always moves during a hold (rotation, bob, scroll). A static hold of even 6 frames reads as lag.
- Every move must finish before the scene's cut. Don't wrap particles from one edge to the other with `%` while they are visible.

**Colour**
- Two loud colours per reel + neutrals. Default pair: hot orange `#FF5E1A` (`OR`) and electric blue `#1F3BFF` (`BL`) on near-black `#05060B` or light grey `#E6EDF3`.
- Alternate dark ↔ loud ↔ light so every cut is a visible change. A client's video uses the client's colours.

**Type**
- Headlines: Space Grotesk 700, huge, tight letter-spacing (−4 to −8).
- Labels: JetBrains Mono, small, uppercase, letter-spacing 1.5–3, 45% opacity, in all 4 corners (`Corners`). This is what makes it read as a "motion reel".
- Arabic: Cairo 700 with `direction: rtl`. Latin tech words inside Arabic captions get Space Grotesk.

## 4. Adding a scene
Contract: `({ f, w, h }) => JSX`, where `f` = local frame, drawn on a 760 px wide virtual canvas (the frame scales it ×1.316 so text reads on a phone). Use `ease` / `pop`, add `<Corners n={…} />`, use `random(seed)` or a seeded function (never `Math.random()`), then add it to `SCENES_V` with a `glow` colour and shift the later `from` values.

## 5. Voice-over workflow
1. Write the lines in `CAPS_V`. `[word]` = boxed. A `[multi word]` group stays one box.
2. When the voice-over exists: transcribe it with word timestamps (e.g. Whisper), set each `CAPS_V[].from` and `SCENES_V[].from` to the frame of the word it belongs to, add `<Audio src={staticFile("vo.wav")} />`, keep music about −19 dB under the voice, final mix about −14 LUFS.

## 6. Don'ts
- No generic camera moves (springy zooms, handheld drift). The motion comes from the graphics.
- Don't copy another creator's footage, logos, characters or exact frames. Recreate the *style and structure* in code.
- Don't use music or sound effects the user doesn't have the rights to.
- No full render before the user approves the stills.
