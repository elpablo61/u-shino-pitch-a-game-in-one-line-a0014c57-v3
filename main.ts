// Pitch a Game in One Line — v3 "Borrowed Time"
// Writes one game pitch line (1-140 chars) to /output/entry.txt.
// Winner pairwise-judged vs v2 "Patch Notes" and all v3 variants:
// a pawn shop where customers trade years of their lives, and today
// the best regular pawned his last Tuesday — a playable trading loop
// with a human stake, in a single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Borrowed Time \u2014 you run a pawn shop where customers trade years of their lives, and today your best regular pawned his last Tuesday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

// Gate: 1-140 chars, single line, no trailing newline — the sealed
// scorer requires 1 to 140 characters of non-whitespace UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`entry length ${ENTRY.length} is outside 1-140 chars or not a single line`);
}

if (!ENTRY || !ENTRY.trim()) {
  throw new Error("entry text must not be empty");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
