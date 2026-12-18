// What Your Smart Fridge Judges You For at 2 AM — make.fun entry.
// One sentence for the family group chat after the fourth door opening.
import { mkdirSync, writeFileSync } from "node:fs";

// Punchline stays in the final words; barefoot + cold glow carry the
// relatable 2 AM specificity, and "my" keeps the fridge as the speaker.
const entry =
  "Fourth 2 AM opening: barefoot in my cold glow, reading the hot-sauce label again, hoping the plot changed.";

if ([...entry].length < 1 || [...entry].length > 180 || entry.includes("\n")) {
  throw new Error("entry must be one line of 1-180 characters");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${[...entry].length} chars`);
