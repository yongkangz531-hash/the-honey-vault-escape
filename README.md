[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/yongkangz531-hash/the-honey-vault-escape/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/yongkangz531-hash/the-honey-vault-escape/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

# THE HONEY VAULT — three locks, one very awake hive

A bright, single-room, single-frame escape game. You are locked in a beekeeper's
honey vault: amber honeycomb walls, a glass observation hive full of very awake
bees, honey jars, a queen chart, painted flower boxes — and one teal vault door
held by **three labeled locks**. Everything you need is visible in the one frame;
the clues are hidden in plain sight. The hive wakes in 10:00. Get out first.

![Cover: one lock open, clue readable, keypad and dial on the door, labeled inventory](screenshots/1-cover.jpg)

## The three locks

1. **PADLOCK** — needs a brass key. The bees are guarding it.
2. **KEYPAD** — dead without a battery; the code is the queen's mark on the chart.
3. **FLOWER DIAL** — turn it to each flower in the order the bees visit them.

Each lock has a red/green status light, the HUD counts `LOCKS x/3`, and locks
open in order. An objective banner always states the current goal in one line,
and eleven progress dots track the chain.

## How to play

- **Click** any labeled spot in the room to search or examine it (hover highlights it).
- **Select an item** in the labeled inventory bar, then click where to use it.
  Wrong combinations give specific feedback, never a dead end.
- **HINT** button (or `H`) gives tiered hints: a gentle nudge (−25), then the
  explicit step (−75). **RESTART** (or `R`) resets the room.
- Keypad: click digits or type number keys. `Esc` steps back from panels.
- Score for every step, a time bonus for escaping fast, stars for few hints,
  and your best escape time is kept in `localStorage`. The 10:00 clock is
  pressure, not a hard fail — at zero the hive wakes and the clock resets.

## Puzzle chain (11 steps)

1. Search the **veil pocket** → HIVE TOOL.
2. Scrape wax off the **QUEEN CHART** → *QUEEN MARKED 4 · 1 · 7* (the clue in plain sight).
3. Take the **SMOKER** from the work table.
4. Puff smoke at the **observation hive** → bees calm, panel loosens.
5. Reach into the hive → **BRASS KEY**.
6. Unlock **LOCK 1 · PADLOCK**.
7. Borrow the **BATTERY** from the radio.
8. Slot it into **LOCK 2 · KEYPAD** → it powers up.
9. Enter the queen's mark **4-1-7** → lock 2 opens.
10. Turn **LOCK 3 · FLOWER DIAL**: SUN → LAVENDER → CLOVER, per the painted flower boxes.
11. Push the **vault door** and escape.

Optional: take the honey dipper from the shelf (+50) and feed Miso the cat (+50).

## Details

- One room, one frame — door, locks, clues, hive and inventory all visible at once.
- Animated bees (they slow down once calmed), smoker smoke, sparkles, sun rays,
  dripping honey, a sleeping cat.
- Synthesized WebAudio sounds (clicks, scrape, puff, buzz, clunk, unlock, win
  chord) — no audio files, no images, **no network requests**. Pure static
  HTML/CSS/ES modules under `game/`; open `game/index.html` in any browser.
- Screenshot states are real, reachable game states, reproducible with
  `?demo=cover|keypad|dial|escaped`.

## Run / hand in

```sh
# play: open game/index.html, or serve the folder
python3 -m http.server -d game 8080   # then http://localhost:8080

# hand in (Node 22, standard library only): copies game/ + screenshots/
# to /output and writes dossier.json via the vendored make.fun library
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see [LICENSE](LICENSE).
