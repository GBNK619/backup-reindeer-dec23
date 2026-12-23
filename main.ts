import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Meet Ctrl+Z, Santa's backup reindeer: undoes one bad landing per night, then buffers until New Year's.";

if (line.trim().length === 0) {
  throw new Error("Entry must not be empty.");
}
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (line.length > 160) {
  throw new Error(`Entry is ${line.length} characters; maximum is 160.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

console.log(line);
console.log(`Characters: ${line.length}/160`);
