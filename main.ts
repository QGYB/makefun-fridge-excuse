// The 2 AM Fridge Excuse — writes a single line to <output dir>/entry.txt.
// Run with Node 22.18+ (native TypeScript type stripping): node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Proof of life: one baby carrot, unharmed. My demands are simple. Buy it some friends.";

const MAX_CODE_POINTS = 100;
const MAX_WORDS = 15;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR.
const LINE_BREAKS = new Set([0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029]);

/** Throws if the line would fail the competition gate. */
function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("Entry line is empty.");
  }

  // Iterate by Unicode code point, not UTF-16 code unit.
  const codePoints = Array.from(line, (char) => char.codePointAt(0) ?? 0);
  if (codePoints.some((codePoint) => LINE_BREAKS.has(codePoint))) {
    throw new Error("Entry line must not contain a line break.");
  }
  if (codePoints.length > MAX_CODE_POINTS) {
    throw new Error(
      `Entry line is ${codePoints.length} code points; the limit is ${MAX_CODE_POINTS}.`,
    );
  }

  const words = line.split(/\s+/).filter((word) => word.length > 0).length;
  if (words > MAX_WORDS) {
    throw new Error(`Entry line is ${words} words; the limit is ${MAX_WORDS}.`);
  }
}

function main(): void {
  // Validate first so a bad line never reaches the disk.
  validate(LINE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  // UTF-8, no trailing newline.
  writeFileSync(join(outputDir, "entry.txt"), LINE, { encoding: "utf8" });
}

main();
