import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "My doorbell camera filmed the delivery driver stealing my package, then emailed me the highlight reel: 'Your Porch, Season 4.'";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
