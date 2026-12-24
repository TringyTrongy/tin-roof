---
name: Rain on a Tin Roof
description: A monsoon lane seen from straight above, painted flat with hard shadows. Every drop you see is a drop you hear.
colors:
  earth: "#5a2a20"
  earth-hover: "#6e362a"
  deep: "#33130f"
  pale: "#f7efe2"
  ring: "#ffe27a"
  ring-hover: "#fff0b3"
  track: "#8a5a4b"
  tin: "#7f8f90"
  tin-rib: "#a9b7b4"
  tin-groove: "#566567"
  tin-seam: "#39474a"
  rust: "#a5532b"
  rust-dark: "#7d3d24"
  tile: "#c2552f"
  tile-mid: "#b54a29"
  tile-bright: "#cd6538"
  tile-dark: "#a84428"
  tile-moss: "#7d5a3c"
  tile-bed: "#8c3520"
  tarp: "#1c62a8"
  tarp-hem: "#114a86"
  eyelet: "#d8dcd0"
  leaf: "#3f8f3a"
  leaf-light: "#58a845"
  leaf-midrib: "#cfe08a"
  water: "#8fa3a0"
  water-sheen: "#b4c3bd"
  wet-edge: "#6d5a50"
  bucket-rim: "#c9cfca"
  bucket-wall: "#6c7775"
  bucket-water: "#4f6f7a"
  bucket-sheen: "#86a4aa"
  bucket-handle: "#e4e8e0"
typography:
  display:
    fontFamily: "Kavoon, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.6vw, 6.6rem)"
    fontWeight: 400
    lineHeight: 0.92
  headline:
    fontFamily: "Kavoon, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.1
  lead:
    fontFamily: "Anek, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.35
  body:
    fontFamily: "Anek, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Anek, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1
  label-main:
    fontFamily: "Anek, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 600
    lineHeight: 1
  small:
    fontFamily: "Anek, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  button: "0.5rem"
  track: "9px"
  round: "50%"
spacing:
  chip-gap: "0.5rem"
  stack: "1rem"
  desk-column: "2.4rem"
  section: "2.8rem"
  article-foot: "4rem"
  gutter: "clamp(1.1rem, 3.4vw, 3.4rem)"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.pale}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "0.1rem 1.15rem 0"
    height: "2.9rem"
  button-hover:
    backgroundColor: "{colors.earth-hover}"
  button-pressed:
    backgroundColor: "{colors.pale}"
    textColor: "{colors.deep}"
  button-main:
    backgroundColor: "{colors.ring}"
    textColor: "{colors.deep}"
    typography: "{typography.label-main}"
    rounded: "{rounded.button}"
    padding: "0.1rem 1.6rem 0"
    height: "3.3rem"
  button-main-hover:
    backgroundColor: "{colors.ring-hover}"
  slider-track:
    backgroundColor: "{colors.track}"
    rounded: "{rounded.track}"
    height: "0.5rem"
  slider-thumb:
    backgroundColor: "{colors.pale}"
    rounded: "{rounded.round}"
    size: "1.8rem"
---

# Design System: Rain on a Tin Roof

## Overview

**Creative North Star: "The Lane from Above"**

The page is a red laterite lane in the monsoon, seen from straight overhead. A tin roof, clay tiles, banana leaves, a blue tarpaulin, a steel bucket and a puddle lie on wet earth, painted in flat colour and casting hard shadows. The picture is the interface: you move your ear across it, and each drop sounds according to what it lands on.

The voice is warm, plain and a little homesick. Type and controls stay few and sit beside or on bare earth, never on a panel laid over the picture. Colour belongs to the materials; the interface around them uses earth, deep brown, pale cream and one yellow.

It is not a sleep app: no gradients, no dark glass panels, no neon rain, no recorded loops.

**Key Characteristics:**
- One full-bleed canvas, drawn in code, with no image assets in the scene.
- Flat fills, a second tone for light, and one shared shadow direction.
- Six recognisable materials, each with its own colour family, splash and sound.
- A yellow ring for the listening point.
- A plain control strip and a single reading column below the lane.

## Colors

Laterite browns and cream for the page, with saturated material colours confined to the picture.

### Primary
- **Ear Yellow** (`ring`): the listening ring, the main button, the focus outline and text selection. `ring-hover` is its hover tint.

### Neutral
- **Laterite** (`earth`): the ground of the lane, the article background and the phone header. It also shows through eyelets and torn leaves.
- **Wet Shadow Brown** (`deep`): the page background, the control strip, and text on yellow or cream.
- **Monsoon Cream** (`pale`): all text and links, button borders, the pressed chip fill and the slider thumb.
- **Laterite Lit** (`earth-hover`) and **Track Clay** (`track`): button hover and slider track.

### Material
Used only inside the picture.
- **Tin:** galvanised grey in three tones plus a dark seam, streaked with `rust` and `rust-dark`.
- **Clay tile:** four orange-reds and an occasional mossy brown over a dark bed.
- **Tarpaulin:** flat blue with a darker hem, translucent creases and pale eyelets.
- **Banana leaf:** two greens split along a yellow-green midrib.
- **Puddle and bucket:** grey-green water with one lighter sheen; the bucket has cooler blues and a pale steel rim.

Rain, ripples and splashes are translucent near-white. The ground speckle is translucent dark and light brown.

### Named Rules
**The One Yellow Rule.** `ring` marks where you listen and how you start, plus focus and selection. It never fills decoration, headings or a second button.

**The Materials Stay Outside Rule.** Tarpaulin blue, leaf green and tile orange describe objects. They are not interface accents.

## Typography

**Display Font:** Kavoon (with system-ui, sans-serif)
**Body Font:** Anek (with system-ui, sans-serif)

**Character:** Kavoon is round and brush-painted, matching the flat painted lane. Anek is plain and open and does all the working text. Both are self-hosted; Kavoon ships at 400, Anek at 400 and 600.

### Hierarchy
- **Display** (400, `clamp(3rem, 6.6vw, 6.6rem)`, 0.92): the title only, balanced over two lines. Fixed at 2.8rem at 820px and below.
- **Headline** (400, 2rem, 1.1): article section headings, balanced.
- **Lead** (400, 1.25rem, 1.35, max 25rem): the two-sentence instruction under the title. 1.0625rem on narrow screens.
- **Body** (400, 1.125rem, 1.5): article text, capped by a 40rem column; also the slider label and status line.
- **Label** (600, 1.125rem, line-height 1): buttons, in sentence case. The main button uses 1.3rem.
- **Small** (400, 1rem): footer sources.

### Named Rules
**The Kavoon Speaks Twice Rule.** Kavoon is for the title and section headings. Buttons, labels and body text are Anek.

## Layout

Three stacked parts: the lane, the desk, the article.

- **Lane:** full width, `calc(100svh - 7.4rem)` tall with a 30rem floor. The canvas fills it. Title, instruction and main button sit top left on bare earth in a column `min(44vw, 38rem)` wide, with no background. The column ignores pointer events except on the button.
- **Desk:** a `deep` strip at least 7.4rem tall with three columns: rain slider (12 to 20rem), the six spot buttons, and the status line.
- **Article:** `earth` background, one centred column of at most 40rem.

**Responsive behaviour.** At 1000px and below the desk becomes one column. At 820px and below the header moves out of the picture to a solid `earth` block above the canvas, the canvas takes `max(18rem, calc(100svh - 29rem))`, and the spot buttons form a three-column grid.

**The composition** is redrawn for the canvas shape. A picture taller than 1.05 times its width uses its own arrangement: bucket top left, tin top right, tile bottom left, tarpaulin bottom right. A wide one keeps the top left clear for the title. Tin, tile, tarpaulin and leaves run off the edges, so the lane reads as continuing.

The canvas renders at up to twice the device pixel ratio. Painted detail scales with the shorter side divided by 900.

## Elevation & Depth

The interface is flat: no box shadows, no blur, no translucent panels. Parts are separated by the solid change between `earth` and `deep`.

Depth exists inside the picture. Every object except the puddle casts one hard-edged shadow of its own outline, offset down and right (14 by 20 at the 900 reference) in `rgba(22, 8, 10, 0.5)`. The puddle is level with the ground and takes a 12-unit wet edge instead. Falling drops are short streaks that close in along a line from the picture's centre, which gives the overhead view.

### Named Rules
**The One Sun Rule.** All shadows share one direction and one strength, have no blur, and belong to painted objects only.

## Shapes

Objects have distinct silhouettes: skewed quadrilaterals for tin, tile and tarpaulin, pointed almond blades for leaves, an irregular lobed blob for the puddle, a circle for the bucket. Detail is geometric and repeated: straight ribs and seam, rivet dots, scalloped tile ends, leaf veins, ringed eyelets. No object is outlined for decoration; edges come from fill and shadow.

Controls have softly rounded corners (0.5rem) with 2px borders. The slider track is a pill and its thumb a circle.

## Components

### Buttons
Plain, outlined and at least 2.9rem tall.
- **Spot button:** transparent with a `pale` border. Hover fills `earth-hover`. The one under your ear is pressed (`aria-pressed`), filled `pale` with `deep` text, and stays in step when the ring is dragged.
- **Main button:** solid `ring` with `deep` text, at least 3.3rem tall, hover `ring-hover`. It toggles between "Hear it" and "Stop the sound". Sound never starts without it.
- **Focus:** a 3px `ring` outline offset 3px, inset 6px on the canvas.

### Rain slider
The label "Rain" sits left and a plain-words amount sits right in 600 weight: a few drops, drizzle, steady rain, heavy rain, downpour. The same words are the slider's spoken value.

### Status line
One sentence in body text naming what you are over, announced to screen readers.

### The ear (signature)
Two concentric `ring` circles, an outer one and a small centre, each drawn over a wider dark brown stroke so it reads on any material. Drag it, tap or click the picture, use the arrow keys, or press a spot button. It grows enough on small canvases to stay visible.

### Drops (signature)
A drop is a falling streak of 0.11 seconds, then an impact over 0.75 seconds. Water gets three widening rings with a dark twin below. Hard and soft surfaces get a short burst of spokes and a shrinking dot, briefer than the rings, with reach set by material; bare ground is fainter with fewer spokes. Louder drops are drawn more strongly, and a silent drop is not drawn.

With reduced motion, streaks and animated splashes are replaced by a still dot that fades.

### Forced colours
Pressed buttons take a `Highlight` border, and the slider track and thumb use system colours.

## Do's and Don'ts

### Do:
- **Do** keep the picture as the main control, with a named button for every surface.
- **Do** give every sounding thing a drop you can see. The heavy-rain hiss is the stated exception.
- **Do** paint new objects in flat fills with the shared shadow, and use the same outline for drawing and hit testing.
- **Do** keep text on bare earth or solid `earth` and `deep`.
- **Do** say in plain words what is modelled and what is not real.

### Don't:
- **Don't** add panels, cards or glass over the lane.
- **Don't** use gradients, glows, neon rain or soft shadows.
- **Don't** add a second interface accent beside `ring`.
- **Don't** swap the synthesised drops for recorded loops.
- **Don't** start sound before the visitor asks.
