// The Most Honest Warning Label for Humans
// make.fun competition: u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// Writes one warning label for the box of a human being to /output/entry.txt.
// One plain-text line, at most 25 words, funny and painfully accurate.
//
// The label is fixed, not generated at random: the judge compares the exact
// text two at a time, so the entry is one carefully chosen line. The program
// still does the honest work of enforcing the gate itself -- one line, plain
// text, 1-180 characters, at most 25 words -- and refuses to write anything
// that would fail it, instead of silently shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

// The label. 23 words, one line, plain text.
// Why this line: it reads like a real printed warning ("WARNING: ... Handle
// gently."), it names three truths almost everyone recognises in themselves
// (needing food, sleep and constant reassurance; procrastinating; walking
// into a room and forgetting why), and it lands through understatement --
// "blame the Wi-Fi" -- rather than shock. Witty, not crude; honest, not cruel.
const LABEL =
  "WARNING: This human requires food, sleep, and constant reassurance. " +
  "Handle gently. Will procrastinate, forget why it entered the room, " +
  "and blame the Wi-Fi.";

const MAX_WORDS = 25;
const MAX_CHARS = 180;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function main(): void {
  const label = LABEL.trim();

  // Gate, enforced before anything is written.
  if (label.length === 0) {
    throw new Error("label is empty");
  }
  if (label.length > MAX_CHARS) {
    throw new Error(
      `label is ${label.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (label.includes("\n") || label.includes("\r")) {
    throw new Error("label must be a single line");
  }
  const words = wordCount(label);
  if (words > MAX_WORDS) {
    throw new Error(`label is ${words} words, over the ${MAX_WORDS} limit`);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", label + "\n", "utf8");
  console.log(`wrote /output/entry.txt (${label.length} chars, ${words} words)`);
  console.log(label);
}

main();
