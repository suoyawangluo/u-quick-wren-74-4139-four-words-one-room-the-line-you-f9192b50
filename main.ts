import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, at most 140 characters: a sentence of context, then the
// words said out loud in the room and immediately regretted.
const entry =
  'Mid-toast at my own wedding, I raised my glass and said, "To my ex—" and the room went silent.';

// Gate: UTF-8 text of 1 to 140 characters, not only white space.
const length = [...entry].length;
if (length < 1 || length > 140 || entry.trim().length === 0) {
  throw new Error(`entry length ${length} outside gate 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
