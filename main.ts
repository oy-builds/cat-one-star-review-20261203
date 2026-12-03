import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review, written by the cat, of its owner's work-from-home setup.
// Final wording: territory stolen, screen-talking, keyboard bed that types back.
const ENTRY =
  "One star. He stole my sunny spot for a glowing box, talks to it all day. My keyboard bed types back. Treats, human.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

if (ENTRY.length < 1 || ENTRY.length > 130 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} out of range (1-130 chars)`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read back and compare byte-for-byte.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt does not match expected text");
}

console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
