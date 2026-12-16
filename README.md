[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Mimzy54/underwater-post-office/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Mimzy54/underwater-post-office/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# The Underwater Post Office

A spot-the-difference game in four hand-drawn deliveries. Somewhere below
the waves, the mail still gets through — but ten details change between
every pair of pictures, and the tide timer is running.

## The four deliveries

1. **The Sorting Hall** (2:45) — an octopus clerk, a tide clock, portholes
   and a service bell that may not stay a bell.
2. **The Coral Postbox Garden** (3:00) — a turtle postie, a red postbox,
   a crab carrying a letter, and a clam keeping a secret.
3. **The Delivery Dock** (3:15) — the mail submarine sails at dawn past
   the beacon, the crane and pier number six. Or is it nine?
4. **The Stamp Vault** (3:30) — a jellyfish lamp, a guard octopus, a
   hanging key and the great round door with its gem.

Each scene is painted from code on a canvas — no images, no downloads, no
network. The second picture is the very same painting routine with that
scene's ten difference switches turned on, so the twins differ only where
a difference says they do.

## How to play

- Click or tap a difference in either picture to ring it on both.
- The big counter and the dots show how many differences remain.
- A wrong mark costs 5 seconds of tide. Hints (3 per scene) pulse a gold
  ring around a hiding place for 50 points.
- Quick finds in a row earn a combo bonus; finishing early earns a time
  bonus and up to three stars per scene, remembered between visits.
- Keyboard: arrow keys move the brass ring, Enter marks, Tab swaps
  picture, H hint, P pause (the pictures are covered), R restart,
  1–4 choose a delivery, Esc opens the scene menu.
- If the tide runs out, the missed differences are ringed in red and
  listed in plain words.

## Running it

Open `game/index.html` in a desktop browser — it plays offline from its
own files. Or serve it locally:

```
node serve.ts            # then open http://localhost:8080
```

Hand-in (writes `dossier.json` beside copies of `game/` and
`screenshots/`):

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Source layout

- `game/index.html` — page, styles and HUD
- `game/src/paint-kit.js` — deterministic drawing helpers (fish, envelopes,
  octopuses, seaweed…)
- `game/src/scenes.js` — the four scene painters and their difference tables
- `game/src/main.js` — game state, input, timer, scoring and overlays
- `main.ts` — dossier hand-in · `serve.ts` — local server
- `shots.json` — the screenshot staging queries
- `vendor/makefun-game.ts` — the make.fun library, copied unchanged

Screenshot staging: `game/index.html?shot=1&found=3` opens scene 1 with
three differences already ringed and the clock held, which is how the
pictures in `screenshots/` were taken.

MIT licensed — see `LICENSE`.
