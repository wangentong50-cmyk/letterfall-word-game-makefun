# letterfall-word-game-makefun

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wangentong50-cmyk/letterfall-word-game-makefun/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wangentong50-cmyk/letterfall-word-game-makefun/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

LETTERFALL is a falling-letters word game: letters rain down in columns and you catch the letters of the big target word, in order, before the columns fill up — combos, column-clear bonuses, 3 lives and 120-second rounds.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in desktop Chrome.

## How to play

A big target word is shown at the top — catch its letters **in order** from the falling rain. Type a letter on your keyboard (or click its tile) to catch it: caught letters turn green, the next letter pulses gold. A wrong letter only resets your combo — no other penalty. If the letter you need hasn't rained down yet, just wait for it.

Letters fall in 8 columns. Finishing the target word pays a big bonus and draws a new, longer target (3 letters at first, up to 7). Catch letters quickly to raise your combo multiplier (up to x8); emptying a whole column pays a bonus. You have 3 lives: a column reaching the top costs one life and clears that column, instead of ending the game. Every 3 words you level up and the rain falls faster. The round lasts 120 seconds — or ends when your lives run out.

---

<sub>Entered on [make.fun](https://make.fun/?ref=4sf28k82&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
