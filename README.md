# 🎬 Claude Code بقى Motion Designer — من غير After Effects

<p align="center">
  <a href="#prompt"><img src="https://img.shields.io/badge/%E2%9A%A1%20GET%20THE%20PROMPT-COPY%20%26%20PASTE-F97316?style=for-the-badge" alt="خد الـ Prompt على طول" height="44"></a>
  <a href="#fill"><img src="https://img.shields.io/badge/%F0%9F%93%9D%20FILL%20YOUR%20DETAILS-NAME%20%C2%B7%20BRAND%20%C2%B7%20COLORS-2563EB?style=for-the-badge" alt="املا بياناتك" height="44"></a>
</p>

<p align="center"><b>👆 دوس على الزرار البرتقاني وهتروح للـ Prompt على طول — املا الخانات والصقه في Claude Code.</b></p>

الـ motion اللي بتشوفه في الريل ده (الـ typography اللي بتتحرك، الـ 3D، الـ dashboards، الـ particles، الـ UI) **مفيهوش ولا timeline ولا After Effects**. ده كله code كتبه Claude Code بـ **Remotion**، وبيطلع فيديو MP4 جاهز.

هنا هتلاقي **الـ Prompts اللي بستخدمها بالظبط**، وكل واحد معاه شرح بيعمل إيه وامتى تستخدمه، وكمان **القواعد** اللي بتخلي الـ motion شكله احترافي ومش شكل AI.

> 💡 انسخ الـ Prompt زي ما هو، وغيّر بس الحاجات اللي بين `[ ]`.

---

## 🔌 الأول: جهّز الأدوات (مرة واحدة)

1. نزّل **Node.js** (نسخة LTS) من الموقع الرسمي: https://nodejs.org
2. نزّل **Claude Code** وافتحه في فولدر فاضي — الشرح الرسمي هنا: https://docs.claude.com/en/docs/claude-code/overview
3. قول لـ Claude Code: *"Create a new Remotion project in this folder"* وهو هيعمل الباقي. ولو حابب تعملها بنفسك: https://www.remotion.dev/docs

> ⚠️ **Remotion** مجاني للأفراد والشركات الصغيرة، والشركات الأكبر محتاجة license. اقرا التفاصيل هنا قبل ما تستخدمه في شغل شركة: https://www.remotion.dev/license

---

<a id="fill"></a>

## 📝 املا بياناتك الأول (مرة واحدة بس)

كل الـ Prompts اللي تحت بتستخدم نفس الخانات دي، املاها مرة وانسخ.

| الخانة | تكتب فيها إيه | مثال |
|---|---|---|
| `[YOUR NAME]` | اسمك أو اسم صفحتك | Steven Tawfik |
| `[BRAND NAME]` | اسم البراند أو المنتج اللي الفيديو عنه | Serenoil |
| `[CONTENT TYPE]` | مجالك / نوع البيزنس | زيوت طبيعية، كافيه، كورس AI |
| `[AUDIENCE]` | مين هيتفرج | أصحاب البيزنس في مصر |
| `[LANGUAGE]` | لغة الكلام اللي على الشاشة | Egyptian Arabic + English tech words |
| `[COLOR 1]` | اللون الأساسي (HEX) | #FF5E1A |
| `[COLOR 2]` | اللون التاني (HEX) | #1F3BFF |
| `[VIDEO LENGTH]` | طول الفيديو بالثواني | 15 |
| `[FORMAT]` | المقاس | 1080x1920 (Reel) أو 1920x1080 (YouTube) |
| `[MAIN TEXT]` | الجملة الكبيرة اللي هتظهر (العنوان) | CLAUDE. motion designer |
| `[NUMBER]` | رقم عايز تبيّنه في الـ dashboard | +312% |

<a id="prompt"></a>

### ⚡ Prompt واحد شامل — املا والصق

املا الخانات والصق الـ Prompt ده في Claude Code جوه فولدر الـ Remotion project:

```
Here are my details:
- Name: [YOUR NAME]
- Brand: [BRAND NAME]
- Niche: [CONTENT TYPE]
- Audience: [AUDIENCE]
- On-screen language: [LANGUAGE]
- Colors: [COLOR 1] and [COLOR 2] (plus near-black #05060B and light grey #E6EDF3)
- Length: [VIDEO LENGTH] seconds, format [FORMAT], 30 fps
- Title text: [MAIN TEXT]
- Hero number: [NUMBER]

Build a motion-design showreel in Remotion that looks like it was made in After Effects.
Draw every scene in code (SVG + CSS). No stock footage, no images.

Scenes (one idea each, 40-60 frames, hard cuts):
1. Dark dot grid, a small glowing spark stretches into a full-width scan line.
2. Kinetic title: the letters of [MAIN TEXT] slide up out of a mask, staggered 2 frames each.
3. Isometric 3D wave: a 15x15 grid of prisms whose heights follow a moving sine wave, colored from [COLOR 1] to pink, with a glass orb floating on top.
4. One big word punches in, then outlined words scroll in opposite directions on [COLOR 2], then a [COLOR 1] wipe.
5. Dashboard: a counter rolls up to [NUMBER], a donut fills, 12 bars grow one by one, a line draws over them.
6. Particles stream in, form a ring, then burst into radial streaks (use Remotion's random(seed) so it is deterministic).
7. Product UI card: toggles flip, a cursor glides in and clicks a button that turns into "Done".
8. Metaballs: blobs orbit and merge into one (SVG goo filter).
9. Logo sting with [BRAND NAME].

Style rules:
- Fast in, long hold: moves take 8-14 frames, then the scene holds and keeps breathing.
- Easing: Easing.bezier(0.22, 1, 0.36, 1). Pops: spring damping 13, stiffness 170, mass 0.7.
- Stagger everything by 2 frames. Never animate everything at once.
- Alternate dark, loud and light backgrounds so every cut is visible.
- Huge bold headlines (Space Grotesk 700, tight letter-spacing), small uppercase mono labels in the 4 corners of every scene.
- Keep all timings in one array at the top of the file so I can re-time it later.

When done: run the typecheck, render 4 still frames so I can review the look, and wait for my OK before rendering the full MP4.
```

**بيعمل إيه؟** بيعملك showreel كامل بـ 9 scenes بنفس ستايل الريل، بألوانك واسم البراند بتاعك. وبيوريك صور الأول قبل ما يعمل render للفيديو كله، عشان ما تضيعش وقت.

---

## 💬 الـ Prompts خطوة بخطوة

لو عايز تبني scene scene وتتحكم في كل واحدة، استخدم دول بالترتيب.

## 🎬 1. الـ Showreel على لابتوب (نفس الريل)

لما تكون عملت الـ scenes وعايز تعرضها على لابتوب على مكتب لامع زي الريل.

```
Put my scenes on a laptop screen inside a [FORMAT] video.
The laptop sits on a glossy dark desk in a dark room, seen at a 3/4 angle
(perspective(2400px) rotateY(-16deg) rotateX(6deg)).
Add a mirrored copy of the laptop under it at 30% opacity with a fade mask, so it looks like a reflection on the desk.
Add a soft light on the wall and desk that takes the color of the current scene.
Keep a fixed line of text at the top the whole video: "[MAIN TEXT]".
Hard cut between scenes with a short whoosh sound 3 frames before each cut.
```

**بيعمل إيه؟** ده الشكل اللي في الريل بالظبط: الشاشة بتنور على المكتب بلون كل scene.
**نصيحة:** لو عايز الشاشات قدام الكاميرا على طول من غير لابتوب، قوله: *"front view, no laptop, each scene appears as a flat screen panel with a quick scale-up and a white flash"*.

---

## ✍️ 2. Kinetic Typography (العنوان اللي بيتحرك)

```
Create a Remotion scene (50 frames, [FORMAT]) for the title "[MAIN TEXT]".
Background: radial gradient of [COLOR 1].
Each letter slides up from behind a mask (overflow hidden), staggered by 2 frames,
eased with Easing.bezier(0.22, 1, 0.36, 1).
Add a second line in italic serif that slides in from the right after the title lands.
Add small uppercase monospace labels in the 4 corners (brand name, "MOTION REEL", scene number, my name).
```

**بيعمل إيه؟** الحروف بتطلع واحد ورا التاني من تحت خط، زي intro الأفلام.

---

## 🧊 3. موجة 3D (Isometric Wave)

```
Create a Remotion scene (60 frames) with an isometric 3D wave drawn in SVG.
A 15x15 grid of prisms (each prism = top rhombus + left face + right face),
projected with x = (i - j) * 25, y = (i + j) * 12.5 - height.
Height = 6 + 34 + 30 * sin(distanceFromCenter * 0.75 - frame * 0.22), growing from flat in the first 30 frames.
Draw in painter's order (i + j ascending).
Start with flat [COLOR 2] tiles, then shift the colors to [COLOR 1] → pink by height.
Float a glass orb (radial gradient, white highlight) with a rotating thin ring above the center.
Dark background.
```

**بيعمل إيه؟** شكل 3D كامل من غير أي برنامج 3D، كله معادلة sin بتتحرك.

---

## 📊 4. Dashboard بأرقام بتجري

```
Create a Remotion dashboard scene (55 frames) on a light grey background for [BRAND NAME].
- A big counter rolls up from a smaller value to [NUMBER] (the % sign in [COLOR 1]).
- A donut chart fills from 12% to 78% (SVG strokeDasharray).
- 12 bars grow one after another, staggered 1.5 frames, the last bar in [COLOR 1].
- A [COLOR 2] line draws over the bars (strokeDashoffset).
- Small mono label at the top: "ENGAGEMENT · LAST 30 DAYS".
```

**بيعمل إيه؟** بيعمل scene أرقام ونتايج، ودي بتنفع جداً في ريلز البيزنس والـ case studies.

---

## ✨ 5. Particles (حلقة وبعدين انفجار)

```
Create a Remotion particles scene (60 frames) on near-black.
420 particles, each with a fixed random angle and radius from Remotion's random(seed) (deterministic).
Frames 0-8: particles stream from left to right as short streaks.
Frames 8-26: they move into a ring (radius about 160px).
Frames 32-54: the ring bursts into radial streaks of random length.
Most particles white, about 15% in [COLOR 1] and 15% in light blue. A small [COLOR 2] glowing dot in the center.
```

**بيعمل إيه؟** ده الـ effect اللي بيبان "غالي" في أي motion reel.
**نصيحة:** لازم `random(seed)` مش `Math.random()`، عشان الفيديو يطلع نفس الشكل كل مرة تعمل render.

---

## 🖱️ 6. Product UI (كارت وكيرسر بيدوس)

```
Create a Remotion product-UI scene (48 frames) on a [COLOR 2] radial background.
A white card pops in (spring): title "[BRAND NAME]", two rows with toggles that flip on at frames 12 and 20 (toggle color [COLOR 1]).
A cursor glides in from the bottom right (ease-out cubic) and clicks the black button at frame 30.
The button squashes to 0.95 for 4 frames and turns [COLOR 1] with the text "Done ✓".
```

**بيعمل إيه؟** بيعرض أي app أو feature كأنها بتتستخدم قدامك، وده ممتاز لإعلانات المنتجات.

---

## 🫧 7. Metaballs (أشكال بتلزق في بعض)

```
Create a Remotion scene (48 frames) on a [COLOR 1] background.
7 dark circles orbit the center and slowly merge into one blob.
Use an SVG goo filter: feGaussianBlur stdDeviation 10, then feColorMatrix "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9".
Add a thin outline ellipse around them that shrinks as they merge.
```

**بيعمل إيه؟** الدواير لما تقرب من بعض تبان كأنها سايلة وبتندمج.

---

## 🔷 8. Shape Morph بـ Trails

```
Create a Remotion scene (40 frames) on a [COLOR 2] gradient.
A white 120-point polygon morphs circle → square → star → triangle while slowly rotating.
Define each shape as a radius function r(angle) and blend between them with eased progress.
Draw 3 delayed outline copies (2, 4 and 6 frames behind) in [COLOR 1] at rising opacity as motion trails.
```

**بيعمل إيه؟** شكل بيتحول لشكل تاني بنعومة ووراه "ظل" بيتحرك، ودي حيلة After Effects كلاسيكية.

---

## 🎙️ 9. ظبط الفيديو على صوتك (Voice Over)

```
I recorded a voice over: vo.wav in the public folder.
Transcribe it with word timestamps, then:
- Move every scene cut so it lands on the word that matches it.
- Show captions in [LANGUAGE], word by word as they are spoken, with tech words in English letters.
- Box the key words in [COLOR 2].
- Lower the music to about -19 dB under the voice, and normalize the final mix to -14 LUFS.
Show me 4 still frames before rendering.
```

**بيعمل إيه؟** بيخلي كل scene تظهر على الكلمة اللي بتقولها، وده بيفرق جداً في الريلز.

---

## 🧠 10. القواعد (الصقها قبل أي طلب motion)

ده الـ Prompt اللي بيخلي الـ motion شكله After Effects مش شكل AI:

```
Motion rules for everything you make in this project:
1. One idea per scene, 40-60 frames at 30 fps. Hard cuts.
2. Fast in, long hold: moves take 8-14 frames, then hold. Never animate evenly across the whole scene.
3. Easing: Easing.bezier(0.22, 1, 0.36, 1). Springs: damping 13, stiffness 170, mass 0.7.
4. Stagger elements by 2 frames.
5. Something always moves during a hold (a slow rotation, a bob, a scroll), so no frame is dead.
6. Two loud colors only: [COLOR 1] and [COLOR 2], plus near-black and light grey. Alternate backgrounds every cut.
7. No camera shake, no random zooms. The motion comes from the graphics.
8. Render frame by frame (Remotion render), never screen-record.
```

**بيعمل إيه؟** دي أهم حاجة في الريبو ده. الـ AI لوحده بيحرك كل حاجة ببطء وبنفس السرعة، والقواعد دي بتخليه يتحرك زي الـ motion designer: سريع وبعدين يقف.

---

## 🇪🇬 تقدر تكتبله بالمصري كمان

```
اعملي فيديو motion بـ Remotion للبراند بتاعي [اسم البراند]، طوله [عدد الثواني] ثانية ومقاسه ريل.
عايز 9 مشاهد: عنوان حروفه بتطلع واحد ورا التاني، موجة 3D، أرقام بتجري لحد [الرقم]،
particles بتعمل دايرة وبعدين تنفجر، كارت app والكيرسر بيدوس عليه، ولوجو في الآخر.
الألوان [اللون الأول] و [اللون التاني]. خلي الحركة سريعة وبعدين تقف، زي After Effects.
وريني صور الأول قبل ما تعمل render.
```

---

## ⚠️ نصايح مهمة

- **اطلب صور الأول (stills)** قبل الـ render الكامل. الصورة بتاخد ثواني والـ render بياخد دقايق.
- **ما تطلبش كل حاجة مرة واحدة.** ابدأ بـ scene أو اتنين، ولما يعجبوك كمّل.
- **راجع الـ license** بتاع Remotion لو هتستخدمه في شغل شركة (الرابط فوق).
- **الأرقام اللي في الـ dashboard** خليها حقيقية لو هتنزل الفيديو كـ نتايج لبيزنس، ما تحطش أرقام مش حقيقية.
- **الصوت:** بعد الـ render اتأكد إن الصوت حوالي -14 LUFS، عشان ما يطلعش واطي جنب باقي الريلز.

## 🚀 الخلاصة

| قبل | بعد |
|---|---|
| تتعلم After Effects شهور | تكتب Prompt بالكلام |
| تدفع لـ motion designer على كل فيديو | تعمل الـ motion بنفسك في ساعة |
| كل تعديل يعني تبدأ من الأول | تغيّر رقم أو لون في سطر واحد |
| شكل "AI" بطيء ومتساوي | قواعد بتخليه سريع ويقف زي المحترفين |

---
لو استفدت، تابعني عشان فيه Prompts وأتمتة أكتر جاية 🔥

**Steven Ayman — Vida AI**
