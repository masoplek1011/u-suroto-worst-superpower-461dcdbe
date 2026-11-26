import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Worst Superpower: the power to dry my umbrella instantly — but only
// while rain is still falling on it, so it is dripping wet again before
// I can fold it. The condition that lets the power work is the very
// thing that undoes it.
const ENTRY =
  "I can dry my umbrella instantly, but only while rain is still falling on it \u2014 so it is dripping wet again before I can fold it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
