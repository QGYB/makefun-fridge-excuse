# The 2 AM Fridge Excuse

[![make.fun · u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/QGYB/makefun-fridge-excuse/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/QGYB/makefun-fridge-excuse/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)

A small program that writes one line: what the fridge has to say for itself at 2 AM.

> You ate it all sleepwalking at 1:05. I said your name. You called me Mom.

The line is 73 characters and 15 words, inside the 100-character and 15-word limits.

## Run

Requires Node 22.18+ (native TypeScript type stripping, no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, or inside `/output` if the variable is unset. The file is UTF-8 with no trailing newline.

The line is validated before anything is written. The program throws and writes nothing if the line is empty, contains a line break, exceeds 100 Unicode code points, or exceeds 15 whitespace-separated words.

## Why this line works

- **The fridge is the witness, not the culprit.** The food is gone and the fridge is the obvious suspect, but it was the only one awake in the kitchen, so it gives a statement instead of an alibi.
- **It never accuses, it only testifies.** There is no "you did this" and no complaint, just three things it saw and heard, reported flat. Leaving the verdict to the listener is what makes the excuse land: you cannot argue with someone who is not arguing.
- **1:05 is evidence.** A round "1 AM" would sound invented. The oddly exact minute sounds like it was read off a log, which makes the account both funnier and harder to dispute.
- **Three short sentences, each one closer in.** What happened, then what the fridge tried, then what you said back. The line moves from the empty shelf to a conversation without spending a spare word.
- **"You called me Mom" is the beat that stays.** It is warm and slightly mortifying rather than mean, and it recasts the fridge as family, the one who is always up when you wander in. It was also the line that won a local pairwise tournament judged against the published judge brief.

## Checked before shipping

- The line was verified by read-back to be exactly 73 characters and 15 words, on one line.
- That is inside both limits: at most 100 characters and at most 15 words.
- The program validates the line before writing, so a line that breaks the gate is never written to disk.

## License

MIT, see [LICENSE](LICENSE).
