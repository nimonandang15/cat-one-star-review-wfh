// One-Star Review, Written by the Cat
// Writes the cat's one-star review of its owner's work-from-home setup
// to /output/entry.txt. Gate: 1-130 characters, roughly 20 words, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "One star. He steals my warm keyboard mid-standup for a 'quick sync,' then gasps when I sit on his face. No lap offered.";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).filter(Boolean).length;
if (chars < 1 || chars > 130) {
  throw new Error(`entry must be 1-130 characters, got ${chars}`);
}
if (words < 15 || words > 28 || ENTRY.split(" ").length !== words) {
  throw new Error(`entry should be roughly 20 words, got ${words}`);
}
if (ENTRY.trim() !== ENTRY || /\n/.test(ENTRY)) {
  throw new Error("entry must be a single non-whitespace-padded line");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`wrote ${OUT_PATH} (${chars} chars, ${words} words)`);
