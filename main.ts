// SPDX-License-Identifier: MIT
// Apakah semua air sama? — make.fun one-line entry.
//
// The entry is a single Indonesian sentence answering "is all water the
// same, and why?" Three salty waters set up the rhythm; the punchline flips
// "tawar" (bland / fresh) onto the ex's promise, the one thing that turns
// out to have no salt at all.
//
// The program validates the line against the bounty's gate (UTF-8 text,
// 1 to 140 characters, one line, not only white space) and writes it to
// entry.txt inside the output directory the grader provides.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Tidak — air laut asin, air mata asin, air keringat asin; yang tawar cuma janji mantan.";

function outputDir(): string {
  // The grader runs with a read-only bot directory, so the output directory
  // the platform provides wins; /output is only the local fallback.
  const provided = process.env.MAKEFUN_OUTPUT_DIR;
  if (provided !== undefined && provided.trim() !== "") {
    return provided;
  }
  const botDir = process.env.MAKEFUN_BOT_DIR;
  if (botDir !== undefined && botDir.trim() !== "") {
    return botDir;
  }
  return "/output";
}

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const length = [...line].length;
  if (length < 1 || length > 140) {
    throw new Error(`entry must be 1 to 140 characters, got ${length}`);
  }
  if (!line.toLowerCase().includes("air")) {
    throw new Error("entry must answer about water");
  }
}

function main(): void {
  checkLine(ENTRY_LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY_LINE, "utf8");
  console.log(
    `wrote ${[...ENTRY_LINE].length} characters to ${target}`,
  );
}

main();
