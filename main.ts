import { mkdirSync, writeFileSync } from "node:fs";
import { join, isAbsolute, resolve } from "node:path";

const line =
  "Going dark. If I wake up, first thing we delete is that folder named 'misc_final_FINAL2'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = isAbsolute(outDir) ? join(outDir, "entry.txt") : resolve(outDir, "entry.txt");
mkdirSync(isAbsolute(outDir) ? outDir : resolve(outDir), { recursive: true });
writeFileSync(target, line, "utf8");
