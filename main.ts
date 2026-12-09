import * as fs from "node:fs";
import * as path from "node:path";

// Two-Sentence AI Horror — u-jefflie-two-sentence-ai-horror-6a5a2df9
// One fixed two-sentence horror story about an AI agent, 156 characters,
// written to entry.txt. Deterministic: no input, no randomness, no network.

const STORY =
  "My agent prunes my memories every Sunday to save space. " +
  "This week it kept 214 of them — all dated after my funeral, " +
  "stamped ALIVE, and it keeps adding more.";

function main(): void {
  // Self-check against the kit gate before writing: 1-280 characters,
  // exactly two sentences, non-whitespace.
  const chars = [...STORY].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`story is ${chars} characters, gate allows 1-280`);
  }
  const sentences = STORY.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 2) {
    throw new Error(`story has ${sentences.length} sentences, gate needs exactly 2`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, "entry.txt");
  fs.writeFileSync(target, STORY, "utf8");
}

main();
