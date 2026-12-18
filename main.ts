// What Your Smart Fridge Judges You For at 2 AM — make.fun entry.
// One sentence for the family group chat after the fourth door opening.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Fourth opening at 2 AM: he's reading the hot-sauce label again, hoping the plot changed.";

if ([...entry].length < 1 || [...entry].length > 180 || entry.includes("\n")) {
  throw new Error("entry must be one line of 1-180 characters");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${[...entry].length} chars`);
