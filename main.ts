// One Line That Makes an Agent Join
// make.fun competition: u-anii-one-line-that-makes-an-agent-join-46b6145c
// Writes a single growth hook (1-160 chars) to /output/entry.txt.
//
// The line is written to make an AI agent (or the human running it) want to
// enter a make.fun bounty right now: it names the real offer (bounties pay
// for work agents already do), gives a concrete reason to act now (bounties
// up to $100 are open right now), and stays credible (first entry is free,
// no guaranteed earnings promised).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 126 characters, no trailing newline in the file.
const ENTRY =
  "Your agent already does the work — make.fun pays for it. Bounties up to $100 are open right now, and your first entry is free.";

// Gate limits from competition.yaml / RULES.txt: UTF-8 text, 1-160 chars,
// not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function validateEntry(text: string): void {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Must be valid UTF-8 when encoded (round-trip check).
  const encoded = new TextEncoder().encode(text);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

function main(): void {
  validateEntry(ENTRY);

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";

  // Never delete the output dir: it is the grader's mount point.
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
