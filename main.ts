// What Your Smart Fridge Judges You For at 2 AM — make.fun entry.
// One sentence for the family group chat after the fourth door opening.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Punchline stays in the final words; barefoot + cold glow carry the
// relatable 2 AM specificity, and "my" keeps the fridge as the speaker.
const entry =
  "Fourth 2 AM opening: barefoot in my cold glow, he's reading the hot-sauce label again, hoping the plot changed.";

const chars = [...entry].length;
if (chars < 1 || chars > 180 || entry.includes("\n") || entry !== entry.trim()) {
  throw new Error("entry must be one trimmed line of 1-180 characters");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
if (readFileSync(`${outDir}/entry.txt`, "utf8") !== entry) {
  throw new Error("read-back does not match entry");
}
console.log(`wrote and verified ${chars} chars`);
