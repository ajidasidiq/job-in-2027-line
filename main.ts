// Your Job in 2027: The Sharpest Line
// make.fun bounty u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287
//
// Writes one single-sentence prediction/roast (1-140 chars) to /output/entry.txt.
//
// The line: a radiologist in 2027. The job is named, the AI action is named
// (it reads the scan), and the twist is the one detail only someone who does
// that work would reach for — the radiologist stops reading and starts
// signing off on the machine's findings, while the malpractice risk quietly
// slides from the human to the software. One beat, no setup, no explainer.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "By 2027, the radiologist won't read your scan — they'll just sign the AI's report and pray the malpractice suit names the software.";

const OUT_PATH = "/output/entry.txt";

// Validation gate: the sealed scorer only accepts UTF-8 text of 1-140
// characters, not only white space. The judge's brief adds its own bar — one
// sentence, one named job, one AI action, one beat — so the gate checks those
// too and fails loudly instead of writing anything that cannot win.
function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length ${text.length} is outside 1-140 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line, no line breaks");
  }
  if (/  /.test(text)) {
    throw new Error("entry has double spaces (padding)");
  }
  // Exactly one sentence: a single terminal period, at the very end, and no
  // other sentence-ending punctuation anywhere in the line.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending with a period");
  }
  // The brief's first criterion: the line must name the job and what AI will
  // do to it, pinned to 2027.
  if (!/2027/.test(text)) {
    throw new Error("entry must be pinned to 2027");
  }
  if (!/radiologist/i.test(text)) {
    throw new Error("entry must name the specific job it roasts");
  }
  if (!/\bAI\b/.test(text)) {
    throw new Error("entry must name what AI does to that job");
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Read back and confirm byte-for-byte: what the grader reads is what we wrote.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt does not match ENTRY");
}
console.log(`wrote ${ENTRY.length} chars to ${OUT_PATH} (verified by read-back)`);
