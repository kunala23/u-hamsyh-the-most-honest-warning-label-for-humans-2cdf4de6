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

// The label, built from its three sentences so each clause can be checked
// on its own before the line is assembled. 23 words, one line, plain text.
// Why this line: it reads like a real printed warning ("WARNING: ... Handle
// gently."), it names three truths almost everyone recognises in themselves
// (needing food, sleep and constant reassurance; procrastinating; walking
// into a room and forgetting why), and it lands through understatement --
// "blame the Wi-Fi" -- rather than shock. Witty, not crude; honest, not cruel.
const LABEL_PARTS = [
  "WARNING: This human requires food, sleep, and constant reassurance.",
  "Handle gently.",
  "Will procrastinate, forget why it entered the room, and blame the Wi-Fi.",
] as const;

const MAX_WORDS = 25;
const MAX_CHARS = 180;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// Assemble the label from its parts. Every part must be a single plain-text
// sentence with no line breaks; a part that breaks that rule is rejected
// here, before the full line is ever built.
function buildLabel(parts: readonly string[]): string {
  const cleaned = parts.map((part) => {
    const trimmed = part.trim();
    if (trimmed.length === 0) {
      throw new Error("label part is empty");
    }
    if (/[\r\n]/.test(trimmed)) {
      throw new Error(`label part contains a line break: ${JSON.stringify(trimmed)}`);
    }
    if (!trimmed.endsWith(".")) {
      throw new Error(`label part must end with a full stop: ${JSON.stringify(trimmed)}`);
    }
    return trimmed;
  });
  return cleaned.join(" ");
}

// Gate self-check: verify the assembled label against every competition
// rule and report exactly which rule fails, so a bad label is never written.
// Returns the word count so the caller can log it.
function validateLabel(label: string): number {
  const failures: string[] = [];
  if (label.length === 0) failures.push("label is empty");
  if (label.length > MAX_CHARS) {
    failures.push(`label is ${label.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (/[\r\n]/.test(label)) failures.push("label must be a single line");
  if (/[^\x20-\x7E]/.test(label)) failures.push("label must be plain ASCII text");
  const words = wordCount(label);
  if (words === 0) failures.push("label has no words");
  if (words > MAX_WORDS) {
    failures.push(`label is ${words} words, over the ${MAX_WORDS} limit`);
  }
  if (failures.length > 0) {
    throw new Error(`label fails the gate: ${failures.join("; ")}`);
  }
  return words;
}

function main(): void {
  const label = buildLabel(LABEL_PARTS);
  const words = validateLabel(label);

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", label + "\n", "utf8");
  console.log(`wrote /output/entry.txt (${label.length} chars, ${words} words)`);
  console.log(label);
}

main();
