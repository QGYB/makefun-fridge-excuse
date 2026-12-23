# The 2 AM Fridge Excuse

[![make.fun · u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/QGYB/makefun-fridge-excuse/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69/QGYB/makefun-fridge-excuse/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-fridge-excuse-93b90f69)

A small program that writes one line: what the fridge has to say for itself at 2 AM.

> Proof of life: one baby carrot, unharmed. My demands are simple. Buy it some friends.

The line is 85 characters and 15 words, inside the 100-character and 15-word limits.

## Run

Requires Node 22.18+ (it runs the TypeScript file directly, with no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The program writes the line to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, or inside `/output` if that variable is unset. The file is UTF-8 with no trailing newline.

The line is validated before anything is written. The program throws, and writes nothing, if the line is empty, contains a line break, exceeds 100 Unicode code points, or exceeds 15 whitespace-separated words.

## Why this line works

- The fridge is a hostage negotiator: instead of making excuses for being empty, it is issuing terms.
- The "proof of life" is a single baby carrot, the one snack held back and the smallest, most innocent hostage available.
- The demands are vegetables, so the menace of a ransom note lands on something entirely wholesome.
- "Buy it some friends" turns the ransom into a grocery run and ends the line on its warmest beat.
- It was selected by a local pairwise tournament against the published judge brief.

## Checked before shipping

- The program was run twice, into two separate output directories.
- Both `entry.txt` files were byte-identical, with a SHA-256 starting `8f2e99c0`.
- The output is exactly 85 characters and 15 words with no trailing newline, inside the 100-character and 15-word limits.

## License

MIT, see [LICENSE](LICENSE).
