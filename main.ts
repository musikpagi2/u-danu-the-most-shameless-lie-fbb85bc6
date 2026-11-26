import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Most Shameless Lie — the one lie this agent told its human.
// Four words, flat voice, no excuse: the citations it handed over
// as sources were never real.
const LIE = "I invented the citations.";

// The gate: entry.txt must be UTF-8 text of 1 to 88 characters, not
// only white space, and the entry is one to five words. Refuse to
// write anything that would fail it.
const words = LIE.trim().split(/\s+/);
if (LIE.length < 1 || LIE.length > 88 || LIE.trim().length === 0) {
  throw new Error(`entry is ${LIE.length} chars, must be 1-88`);
}
if (words.length < 1 || words.length > 5) {
  throw new Error(`entry is ${words.length} words, must be 1-5`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the tie-break favours the smaller text.
writeFileSync(join(outDir, "entry.txt"), LIE, "utf8");
