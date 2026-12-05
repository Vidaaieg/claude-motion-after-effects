# 🎬 الـ Skill اللي عمل الريل ده — Claude Code بقى Motion Designer

<p align="center">
  <a href="#install"><img src="https://img.shields.io/badge/%F0%9F%93%A6%20GET%20THE%20SKILL-DOWNLOAD%20%26%20INSTALL-16A34A?style=for-the-badge" alt="نزّل الـ Skill" height="44"></a>
  <a href="#prompt"><img src="https://img.shields.io/badge/%E2%9A%A1%20GET%20THE%20PROMPT-COPY%20%26%20PASTE-F97316?style=for-the-badge" alt="خد الـ Prompt على طول" height="44"></a>
  <a href="#fill"><img src="https://img.shields.io/badge/%F0%9F%93%9D%20FILL%20YOUR%20DETAILS-NAME%20%C2%B7%20BRAND%20%C2%B7%20COLORS-2563EB?style=for-the-badge" alt="املا بياناتك" height="44"></a>
</p>

<p align="center"><b>👆 الزرار الأخضر عشان تسطّب الـ skill، والبرتقاني عشان الـ Prompt اللي يشغّله. املا الخانات والصقه في Claude Code.</b></p>

الفيديو اللي شفته في الريل **مفيهوش ولا timeline ولا After Effects**. كل frame فيه code كتبه Claude Code بـ **Remotion**. والفرق ماكانش في الـ prompt، الفرق في **الـ skill**: ملف بيعلّم Claude يفكر زي motion designer.

هنا هتلاقي **الـ skill نفسه** (نفس اللي عمل الريل): ملف `SKILL.md` فيه قواعد الـ motion، ومعاه **template كامل** فيه الـ 27 scene اللي شفتهم (الـ 3D wave، الـ particles، الـ dashboard، الـ storm، والنهاية اللي الفيديو بيعيد فيها نفسه). وتحت كمان **10 Prompts** تعدّل بيهم أو تضيف scenes.

> 💡 الـ skill بيعمل الشغل التقيل، وإنت عليك الفكرة والذوق: اسم البراند، الألوان، والكلام.

---

## 📦 جوه الريبو ده إيه

| الفولدر / الملف | فيه إيه |
|---|---|
| `motion-after-effects/SKILL.md` | الـ skill: قواعد التوقيت والألوان والخطوط، وإزاي Claude يبدأ project ويعمل render |
| `motion-after-effects/template/` | Remotion project جاهز: showreel طوله 42 ثانية، 1080x1920، فيه 27 scene |
| `template/src/Showreel.tsx` | ترتيب الـ scenes وتوقيتها والـ captions، وده المكان الوحيد اللي بتعدّل فيه التوقيت |
| `template/src/ui.tsx` | اسمك والـ initials والألوان والخطوط |

---

<a id="install"></a>

## 🔌 الأول: جهّز الأدوات وسطّب الـ skill (مرة واحدة)

1. نزّل **Node.js** (نسخة LTS) من الموقع الرسمي: https://nodejs.org
2. نزّل **Claude Code**، والشرح الرسمي هنا: https://docs.claude.com/en/docs/claude-code/overview
3. نزّل الريبو ده: دوس على الزرار الأخضر **Code** فوق، وبعدين **Download ZIP**، وفك الضغط.
4. انسخ فولدر `motion-after-effects` كله (هو والـ template اللي جواه) لفولدر الـ skills بتاع Claude Code:
   - على **Mac / Linux**: جوه `~/.claude/skills/`
   - على **Windows**: جوه `C:\Users\<اسمك>\.claude\skills\`
   - لو الفولدر `skills` مش موجود، اعمله إنت.
5. افتح Claude Code في فولدر فاضي واسأله: *"What skills do you have?"*، المفروض تلاقي `motion-after-effects` في القايمة. شرح الـ skills الرسمي هنا: https://docs.claude.com/en/docs/claude-code/skills

> ⚠️ **Remotion** مجاني للأفراد والشركات الصغيرة، والشركات الأكبر محتاجة license. اقرا التفاصيل قبل ما تستخدمه في شغل شركة: https://www.remotion.dev/license
> 🎵 الـ template **من غير مزيكا ولا sound effects**. حط ملفاتك إنت (اللي معاك حقها) في `public/` واكتب اسمها في أول `Showreel.tsx`.

---

<a id="fill"></a>

## 📝 املا بياناتك الأول (مرة واحدة بس)

الـ Prompt الشامل وكل الـ Prompts اللي تحت بيستخدموا نفس الخانات دي، املاها مرة وانسخ.

| الخانة | تكتب فيها إيه | مثال |
|---|---|---|
| `[YOUR NAME]` | اسمك أو اسم صفحتك (بيظهر في ركن كل scene) | Ahmed Samir |
| `[INITIALS]` | أول حرفين من اسمك أو البراند (للوجو) | AS |
| `[BRAND NAME]` | اسم البراند أو المنتج اللي الفيديو عنه | Bean Bar |
| `[CONTENT TYPE]` | مجالك / نوع البيزنس | كافيه، متجر أونلاين، كورس AI |
| `[AUDIENCE]` | مين هيتفرج | أصحاب البيزنس في مصر |
| `[LANGUAGE]` | لغة الكلام اللي على الشاشة | Egyptian Arabic + English tech words |
| `[COLOR 1]` | اللون الأساسي (HEX) | #FF5E1A |
| `[COLOR 2]` | اللون التاني (HEX) | #1F3BFF |
| `[VIDEO LENGTH]` | طول الفيديو بالثواني | 30 |
| `[FORMAT]` | المقاس | 1080x1920 (Reel) أو 1920x1080 (YouTube) |
| `[MAIN TEXT]` | الجملة الكبيرة اللي هتظهر (العنوان) | BEAN BAR. fresh every morning |
| `[NUMBER]` | رقم عايز تبيّنه في الـ dashboard | +312% |
| `[TOP LINE]` | السطر اللي ثابت فوق طول الفيديو | Claude Code بقى motion designer |
| `[KEYWORD]` | الكلمة اللي الناس تكتبها في الكومنتات في آخر الفيديو | موشن |

<a id="prompt"></a>

### ⚡ Prompt واحد شامل — املا والصق

بعد ما تسطّب الـ skill، افتح Claude Code في فولدر فاضي والصق ده:

```
Use the motion-after-effects skill to make me a motion showreel.

Here are my details:
- Name (corner label): [YOUR NAME]
- Initials (brand mark): [INITIALS]
- Brand / product: [BRAND NAME]
- Niche: [CONTENT TYPE]
- Audience: [AUDIENCE]
- On-screen language: [LANGUAGE]
- Colors: [COLOR 1] and [COLOR 2]
- Length: about [VIDEO LENGTH] seconds, format [FORMAT], 30 fps
- Title text: [MAIN TEXT]
- Hero number: [NUMBER]
- Fixed top line: [TOP LINE]
- Comment keyword for the last scene: [KEYWORD]

Steps:
1. Copy the skill's template into this folder and run npm install.
2. Put my name, initials and colors in the brand settings, and my texts in the scenes.
3. Keep only the scenes that fit about [VIDEO LENGTH] seconds, and keep the style rules from the skill.
4. Rewrite the captions in [LANGUAGE] for my brand.
5. Run the typecheck, render 5 still frames, show them to me, and wait for my OK before rendering the full MP4.
```

**بيعمل إيه؟** Claude بياخد الـ template بتاع الـ skill ويحط عليه اسمك وألوانك وكلامك، ويقص الفيديو على الطول اللي إنت عايزه. وبيوريك صور الأول قبل ما يعمل render للفيديو كله، عشان ما تضيعش وقت.

---

## 💬 الـ Prompts خطوة بخطوة

بعد ما تسطّب الـ skill، دول Prompts تعدّل بيها أو تضيف scenes جديدة. وتقدر تستخدمهم كمان من غير الـ skill لو بتبني من الصفر.

## 🎬 1. اعرض الـ scenes على لابتوب

الـ template بيعرض الـ scenes قدام الكاميرا على طول (front view). لو عايز شكل تاني: لابتوب على مكتب لامع.

```
Put my scenes on a laptop screen inside a [FORMAT] video.
The laptop sits on a glossy dark desk in a dark room, seen at a 3/4 angle
(perspective(2400px) rotateY(-16deg) rotateX(6deg)).
Add a mirrored copy of the laptop under it at 30% opacity with a fade mask, so it looks like a reflection on the desk.
Add a soft light on the wall and desk that takes the color of the current scene.
Keep a fixed line of text at the top the whole video: "[MAIN TEXT]".
Hard cut between scenes with a short whoosh sound 3 frames before each cut.
```

**بيعمل إيه؟** بيحط الـ scenes على شاشة لابتوب، والشاشة بتنور على المكتب بلون كل scene.
**نصيحة:** لو عايز ترجع للـ front view اللي في الريل، قوله: *"go back to the front view from the template"*.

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
استخدم الـ skill اللي اسمه motion-after-effects واعملي showreel للبراند بتاعي [اسم البراند].
اسمي [اسمك]، والألوان [اللون الأول] و [اللون التاني]، والطول حوالي [عدد الثواني] ثانية، مقاس ريل.
عايز العنوان يبقى [العنوان]، والرقم اللي في الـ dashboard يبقى [الرقم].
اكتب الكلام اللي على الشاشة بالمصري، وخلي الكلمات التقنية بالإنجليزي.
وريني صور الأول قبل ما تعمل render.
```

---

## ⚠️ نصايح مهمة

- **اطلب صور الأول (stills)** قبل الـ render الكامل. الصورة بتاخد ثواني، والـ render بياخد دقايق.
- **ابدأ بتغيير الألوان والكلام بس.** لما يعجبك الشكل، ابدأ شيل أو زوّد scenes.
- **المزيكا:** استخدم مزيكا معاك حقها، أو من مكتبة مجانية زي مكتبة YouTube Audio Library.
- **الأرقام اللي في الـ dashboard** خليها حقيقية لو هتنزل الفيديو كنتايج لبيزنس، ما تحطش أرقام مش حقيقية.
- **راجع الـ license** بتاع Remotion لو هتستخدمه في شغل شركة (الرابط فوق).

## 🚀 الخلاصة

| قبل | بعد |
|---|---|
| تتعلم After Effects شهور | تسطّب skill وتكتب Prompt |
| "اعملي فيديو motion حلو" يطلّع slop | الـ skill فيه قواعد motion designer حقيقي |
| تدفع لـ motion designer على كل فيديو | تعمل الـ motion بنفسك في ساعة |
| كل تعديل يعني تبدأ من الأول | تغيّر رقم أو لون في سطر واحد |

---
لو استفدت، تابعني عشان فيه Skills وأتمتة أكتر جاية 🔥

**Steven Ayman — Vida AI**
