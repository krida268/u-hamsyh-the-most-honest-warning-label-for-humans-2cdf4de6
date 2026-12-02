// The Most Honest Warning Label for Humans — one-line warning label entry.
// Writes the label to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt locally).
// Gate: UTF-8 text, 1-180 characters; judge brief: at most 25 words, one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final label: the shower-argument truth — everyone rehearses the perfect
// comeback alone, wins it, and then says none of it face to face. Reads as
// packaging copy, lands by understatement, and repeats well.
const label =
  "WARNING: rehearses arguments in the shower, wins every one, and says none of it in person.";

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
