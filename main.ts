import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-200 chars, not only whitespace.
// One line: a doorbell camera treats porch piracy as a TV series.
// Winner-study rounds 3-4: the premise is fresh — the camera acts as a TV
// producer (highlight reel, Season 4 = the fourth time), 0 hits in
// used-premises.md and no doorbell entry on the board. Two beats: it filmed
// the theft, then emailed the highlight reel. Concrete object: doorbell
// camera, package, highlight reel. Countable absurdity: Season 4. Quoted
// kicker, 4 words ("'Your Porch, Season 4.'"), ends on the twist, never
// explains the joke. 126 chars = 63% of the 200 gate.
// Revision: length is counted in code points ([...ENTRY].length, not
// .length), and the entry is checked to be a single line.
const MAX_CHARS = 200;

const ENTRY =
  "My doorbell camera filmed the delivery driver stealing my package, then emailed me the highlight reel: 'Your Porch, Season 4.'";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
