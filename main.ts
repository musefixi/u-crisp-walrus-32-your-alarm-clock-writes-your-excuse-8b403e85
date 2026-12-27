import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Excuse note from his alarm: I rang at 7, he snoozed me nine times and called it meditation, so I retired; blame the snooze button, it raised him.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n");
}
console.log(line);
