/**
 * The 2 AM Fridge Excuse — make.fun entry.
 *
 * Writes a single line (what the fridge has to say for itself at 2 AM) to
 * entry.txt inside the output directory: MAKEFUN_OUTPUT_DIR if set,
 * otherwise /output. The file is UTF-8 with no trailing newline.
 *
 * The line is validated before anything touches the disk. If it is empty,
 * contains a line break, is longer than 100 Unicode code points, or has more
 * than 15 whitespace-separated words, the program throws and writes nothing.
 *
 * Run (Node 22.18+, no dependencies):
 *
 *   MAKEFUN_OUTPUT_DIR=./out node main.ts
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "You ate it all sleepwalking at 1:05. I said your name. You called me Mom.";

const MAX_CODE_POINTS = 100;
const MAX_WORDS = 15;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK_CODE_POINTS: ReadonlySet<number> = new Set([
  0x000a, 0x000b, 0x000c, 0x000d, 0x0085, 0x2028, 0x2029,
]);

function hex(codePoint: number): string {
  return "U+" + codePoint.toString(16).toUpperCase().padStart(4, "0");
}

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("Entry line is empty.");
  }

  const codePoints = Array.from(line, (ch) => ch.codePointAt(0) as number);

  for (const cp of codePoints) {
    if (LINE_BREAK_CODE_POINTS.has(cp)) {
      throw new Error(`Entry line contains a line break (${hex(cp)}); it must be one line.`);
    }
  }

  if (codePoints.length > MAX_CODE_POINTS) {
    throw new Error(
      `Entry line is ${codePoints.length} code points; the limit is ${MAX_CODE_POINTS}.`,
    );
  }

  const words = line.split(/\s+/u).filter((word) => word.length > 0);

  if (words.length === 0) {
    throw new Error("Entry line is empty.");
  }

  if (words.length > MAX_WORDS) {
    throw new Error(`Entry line is ${words.length} words; the limit is ${MAX_WORDS}.`);
  }
}

function main(): void {
  // Validate first: nothing is created or written unless the line passes.
  validate(LINE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, { encoding: "utf8" });
}

main();
