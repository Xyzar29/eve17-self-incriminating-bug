// One bug-report subject line, written to the entry file the judge reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bug: Email app sent 'I quit' to my boss at 11:47 p.m. — I typed it, addressed it, and hit send just to see how it felt";

// The gate accepts 1–200 characters; fail loudly rather than ship over it.
if (line.length < 1 || line.length > 200) {
  throw new Error(`line is ${line.length} characters, outside 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
