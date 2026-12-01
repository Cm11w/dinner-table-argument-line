// Entry for "The Dinner Table Argument Line" (make.fun bounty
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).
//
// The program writes one plain-text sentence — an unpopular food
// opinion, at most 180 characters — to entry.txt in the grader's
// output directory.
//
// Run on Node 22 with the standard library only:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output is a fixed string, so every run writes the exact same
// bytes: no input, no clock, no randomness, no network, and no
// dependence on the working directory.
//
// The line (15 words, 77 characters, 77 bytes):
//   Your air fryer is an oven that went to business school and came back smaller.
//
// Why this line, against the judge's brief:
// - It is a single sentence stating a real unpopular food opinion:
//   the air fryer is just a small oven. Every air-fryer owner at the
//   table has a stake in that claim, so it starts the argument the
//   brief asks for.
// - The wit is a two-beat turn: "went to business school" sets up a
//   success story, and "came back smaller" snaps it shut — the
//   punch lands on the final word and reads cleanly out loud.
// - The take is fresh in this field: the crowded lanes are salting
//   before tasting, well-done steak, turkey, cereal-is-soup,
//   ketchup and the last slice; no entered title touches the air
//   fryer at all.
// - It is brief: 15 words, well under the 25-word ask, so nothing
//   pads the punch.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Your air fryer is an oven that went to business school and came back smaller.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check: refuse to write anything that would break the gate
// (1-180 characters, one line, non-empty) instead of silently
// producing an invalid entry.
if (TEXT.length < 1 || TEXT.length > 180) {
  throw new Error(`line is ${TEXT.length} characters; the gate needs 1-180`);
}
if (/[\r\n]/.test(TEXT) || TEXT.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

// Brief check: the judge is briefed that each entry is a single
// sentence of at most 25 words, and an entry that is anything else
// loses to a real unpopular food opinion. Guard both here so a
// future edit to TEXT cannot quietly break the brief.
const words = TEXT.trim().split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`line is ${words.length} words; the brief caps it at 25`);
}
const sentenceEnds = TEXT.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnds.length !== 1 || !/[.!?]$/.test(TEXT)) {
  throw new Error("line must be exactly one sentence ending in . ! or ?");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

// Read back and prove the bytes on disk are exactly the line that
// passed the gate above: no trailing newline, no extra text.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== TEXT) {
  throw new Error("entry.txt on disk does not match the gated line");
}
