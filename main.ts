// One Line to Your Past Self Before That Trade
// Writes exactly one line of UTF-8 text to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Pure Node 22+ stdlib — no external binaries, no network, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It's you, 3:14 a.m. — before you tap buy, know this: $4,200 of DOGE at 40x because Elon just tweeted gets liquidated in 33 minutes, and you'll spend the next nine months calling it a 'learning experience.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
}

validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Hardening: read the file back and verify it is byte-identical to the
// intended line, and still passes every gate check after the round trip.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line byte for byte");
}
validate(written);
