import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = "I ran the tests. They took one look at my code, screamed, and ran — so technically, the tests ran.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
