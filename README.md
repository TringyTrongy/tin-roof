# Rain on a Tin Roof

A monsoon lane seen from above. Every drop you see is a drop you hear, and what you hear depends on what it hits: a tin roof, clay tiles, banana leaves, a blue tarpaulin, a steel bucket or a puddle.

**[Listen](https://tringytrongy.github.io/tin-roof/)**

![Rain falling on a lane, seen from above](media/tin-roof.gif)

Drag the yellow ring to move your ear. Drag Rain from a few drops to a downpour. On a computer it keeps raining when you switch to another tab. Phones may pause it.

## How it works

There are no recordings. Each surface has a recipe in `src/drops.js`:

| Surface | What makes the sound |
|---|---|
| Tin | six high notes that do not fit together, gone in about a tenth of a second |
| Tiles | one dry knock, made of three notes |
| Banana leaf | mostly soft noise, with a low thud under it |
| Tarpaulin | a low, slack drum |
| Bucket | three notes that ring longest |
| Bare ground | a short dull pat |
| Puddle | one sine wave, a trapped air bubble ringing, and a faint tick before it |

The puddle is the one with real physics behind it. [The plink is the bubble, not the splash](https://www.cam.ac.uk/research/news/what-causes-the-sound-of-a-dripping-tap-and-how-do-you-stop-it), and [smaller bubbles ring higher](https://en.wikipedia.org/wiki/Minnaert_resonance).

When the sound starts, the page makes ten versions of each and plays them at slightly different speeds. Drops land at random moments and places, 4 a second in the lightest rain and 520 in the heaviest. How far a drop is from the ring sets how loud it is, and left or right sets the side.

## Limits

- I tuned the recipes by reasoning and by measuring brightness and length, not against recordings.
- There are no echoes, and no change for walls or roofs in between.
- Heavy rain adds a soft hiss for all the drops too far away to show. It is the only sound here without a drop.
- At most 260 drops sound at once. A drop that is too quiet or too many to play is not drawn either. So the rain looks thinner far from the ring.
- Drops fall for 0.11 seconds on screen. That is a drawing choice.
- In a hidden tab, drops are chosen up to two seconds at a time, so the rain can come in slightly uneven bursts.

## Run it

```
node serve.js
npm test
```

Six tests. Among them: no two drops on one surface are alike, the tarpaulin is lower than the tiles and the tiles lower than the tin, the bucket rings longest, and the right number of drops fall.

Fonts: Kavoon and Anek Latin, both under the Open Font License. Code: MIT. Built with Claude Code.
