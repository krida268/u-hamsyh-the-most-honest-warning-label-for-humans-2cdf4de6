// The Most Honest Warning Label for Humans — one-line warning label entry.
// Writes the label to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt locally).
// Gate: UTF-8 text, 1-180 characters; judge brief: at most 25 words, one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised label (round 1: 294/1667): packaging legalese turned on human
// behaviour — ask what's wrong more than twice and the warranty voids,
// because the unit says "nothing" and means the opposite. Deadpan label
// voice, universally recognised, punchline on the final word.
const label =
  "Warranty void if asked 'what's wrong' more than twice; unit will say 'nothing' and mean the opposite.";

const words = label.split(/\s+/).length;
if (words > 25) {
  throw new Error(`label must be at most 25 words, got ${words}`);
}
if (label.length < 1 || label.length > 180) {
  throw new Error(`label must be 1-180 characters, got ${label.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), label + "\n", "utf8");
