// The One-Line Laugh-Off — one funny line, written to /output/entry.txt.
//
// Judge brief, in order: a genuine laugh first, then a real twist, then
// tightness, freshness, and landing on the first read. The joke below turns
// on the last words: the "relaxing" thing the speaker plays is the one
// sound no one finds relaxing.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked my smart speaker to play something relaxing. It started reading my bank statements.";

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  console.log(`wrote ${line.length} characters to /output/entry.txt`);
}

main();
