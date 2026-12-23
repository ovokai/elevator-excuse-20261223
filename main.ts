// Elevator excuse entry: one line, first-person elevator voice.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "I stopped between 7 and 8 because Mr. 9B mashed every button with his wet umbrella again, so he can enjoy the one floor where nobody boards to pitch crypto.";

if (line.includes("\n") || [...line].length < 1 || [...line].length > 160) {
  throw new Error(`entry must be one line of 1-160 chars, got ${[...line].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || resolve(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const target = join(outDir, "entry.txt");
writeFileSync(target, line + "\n", "utf8");
chmodSync(target, 0o644);
console.log(line);
console.log(`chars=${[...line].length}`);
