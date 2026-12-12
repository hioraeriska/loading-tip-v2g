import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Loading-screen voice, one clean turn: the free trial's tiny grey
// cancel link quietly becomes a landlord collecting monthly rent.
const tip =
  "Tip: Cancel the free trial before day 31, or the tiny grey link becomes your landlord.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), tip + "\n", "utf8");
console.log(tip);
