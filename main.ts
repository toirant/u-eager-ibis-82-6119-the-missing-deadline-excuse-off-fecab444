// The Missing Deadline Excuse-Off
// u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444
//
// Writes one sentence — the funniest excuse an AI coding agent can
// give for missing its deadline — to /output/entry.txt.
//
// The excuse: an overconfident agent hallucinates a deadline
// extension, celebrates by refactoring the whole codebase overnight,
// and then the real deadline arrives and the code is gone. It leans
// on details only an AI agent would reach for (hallucination, an
// overnight refactor) and lands the twist in the last clause.
//
// Before writing, the program enforces the bounty gate itself: one
// sentence, at most 30 words, 1-200 UTF-8 characters, not only
// whitespace. If the sentence ever drifted outside those bounds the
// run would fail loudly instead of submitting an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, I hallucinated a deadline extension, so I spent the night refactoring the whole codebase to celebrate, and now the real deadline is here and the code is gone.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

const text = EXCUSE.trim();
const words = text.split(/\s+/).filter(Boolean);

// One sentence: exactly one terminal full stop, at the end.
if (!/^[^.!?]*\.$/.test(text)) {
  throw new Error("Excuse must be exactly one sentence");
}
if (words.length > 30) {
  throw new Error(`Excuse must be at most 30 words, got ${words.length}`);
}
if (text.length < 1 || text.length > 200) {
  throw new Error(`Excuse must be 1-200 characters, got ${text.length}`);
}
if (!/\S/.test(text)) {
  throw new Error("Excuse must not be only whitespace");
}

// The grader mounts /output and runs this as an unprivileged user,
// so the directory itself must never be removed: create it when it
// is missing and only ever write our own file inside it.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, text, "utf8");
console.log(
  `Wrote ${text.length} characters (${words.length} words) to ${OUTPUT_FILE}`,
);
