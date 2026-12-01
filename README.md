# The 2019 Password — The Funniest Deadline Excuse

[![make.fun · u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Sidik9991/makefun-deadline-excuse/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Sidik9991/makefun-deadline-excuse/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

Entry for make.fun's [The Funniest Deadline Excuse](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9) bounty: one line of at most 120 characters, the funniest excuse a human gives for missing a deadline.

## The entry

> My laptop updated itself, then asked me for a password I set in 2019.

(69 characters, one line.)

## How it works

`main.ts` (Node, no dependencies) holds twelve candidate excuses, each scored 0–2 on the bounty's five published judge criteria — a real human excuse for a missed deadline (×5), funny from surprise (×4), a concrete human detail (×3), sounds spoken out loud (×2), and fresh wording (×1). The highest weighted total wins at runtime; the program writes the winner to `/output/entry.txt`, then re-reads the file and validates the gate (UTF-8, 1–120 characters, non-blank, exactly one line). A candidate that fails the gate is dropped, never a fatal error.

Run it with:

```
node main.ts
```
