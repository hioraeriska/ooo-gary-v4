// Gary Covers My Inbox — one-line out-of-office auto-reply.
// Final beats, in escalating order: the absence window sets a calm,
// professional expectation; naming Gary as the delegate makes the
// coverage feel handled; then three replies land with the wrong
// register for each recipient — a passive-aggressive corporate phrase
// to my mother, a vague deferral to the CEO, and finally
// "unsubscribe" to HR, which reads like resigning by mailing list.
// The last beat is the punchline, so nothing follows it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const absence = "I'm away until Monday.";
const coverage = "Gary covers my inbox;";

// Each reply is a stock inbox phrase aimed at exactly the wrong person.
const misdirectedReplies: string[] = [
  "he has replied 'per my last email' to my mother",
  "'circle back' to the CEO",
  "and 'unsubscribe' to HR.",
];

function composeLine(): string {
  return `${absence} ${coverage} ${misdirectedReplies.join(", ")}`;
}

const line = composeLine();
if (line.length > MAX_CHARS) {
  throw new Error(`entry line is ${line.length} chars, limit is ${MAX_CHARS}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
