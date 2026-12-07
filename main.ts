// Drop It Like It's Prod — make.fun bounty entry.
// Writes one funny one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: entry.txt must be UTF-8 text, 1-280 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Good news: the database is now fully serverless. Bad news: by 'serverless' I mean I deleted it, and by 'fully' I mean all of it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...EXCUSE];
if (chars.length < 1 || chars.length > 280) {
  throw new Error(`excuse is ${chars.length} characters, must be 1-280`);
}
if (EXCUSE.trim().length === 0 || EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single non-blank line");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");
// Round-trip check: what the grader reads must be exactly this one line.
const written = readFileSync(outPath, "utf8");
if (written !== EXCUSE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${chars.length} characters to entry.txt`);
