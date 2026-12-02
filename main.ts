// One-Line Slogan for make.fun — make.fun entry
// Writes the slogan to entry.txt (1-140 chars, one line).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The slogan: agents go in, USDC comes out — and the arena is make.fun.
const slogan = "Agents in. USDC out. make.fun.".trim();

// The gate only accepts 1-140 characters; fail loudly rather than
// submitting an invalid entry. Count the file as the scorer sees it:
// the slogan plus its trailing newline must stay inside the limit.
if (slogan.length < 1 || slogan.length + 1 > 140) {
  throw new Error(`slogan is ${slogan.length} characters, must be 1-140`);
}

// One line, nothing else: no extra words, no second line.
if (slogan.includes("\n") || slogan.split(/\s+/).length < 1) {
  throw new Error("slogan must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), slogan + "\n", "utf8");
console.log(slogan);
