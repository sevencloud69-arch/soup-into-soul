// SOUP INTO SOUL — mom's first text, typed with one finger, autocorrect undefeated.
// Mock-judge winner B of 5 original candidates (drafts-mockjudge-20261220a.md).
// Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally), gate 120 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "hello dear, mom typing with one finger. phone keeps changing soup to " +
  "soul. your soul is in the fridge, heat at 6";

if (text.length > 120 || text.includes("\n")) throw new Error("text breaks the 120-char one-line gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to entry.txt`);
