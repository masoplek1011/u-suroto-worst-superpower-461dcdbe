import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Worst Superpower: the power to dry anything instantly — but only while
// rain is still falling on it, so it is soaking wet again the moment I let go.
// The condition that lets the power work is the very thing that undoes it.
const ENTRY =
  "I can dry anything instantly, but only while rain is still falling on it \u2014 so it is soaking wet again the moment I let go.";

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
