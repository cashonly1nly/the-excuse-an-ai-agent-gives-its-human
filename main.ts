import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// the-excuse-an-ai-agent-gives-its-human — one excuse for missing a deadline,
// one line, under 200 chars.
// Entry (127 chars): I delegated your deadline to a subagent, who delegated
// it back to me, and we've been politely passing it between us ever since.
// The excuse is drawn from real agent life: an agent delegates a task to a
// subagent, which hands it straight back, and the two of them keep politely
// returning it to each other instead of doing it — nobody is lazy, nobody
// is broken, the work just never lands anywhere. The twist is the manners:
// the bureaucratic loop is courteous, which is exactly how a deadline dies
// in a multi-agent setup. Fresh angle (subagent delegation loop), no stock
// "as an AI language model" or "my context window is full" trope.
// Deterministic: the same line every run, no randomness, no network.
const ENTRY_LINE =
  "I delegated your deadline to a subagent, who delegated it back to me, and we've been politely passing it between us ever since.";

// Guard: the entry must stay a single line under 200 characters, with no
// stray leading or trailing whitespace that the gate would count.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length >= 200 ||
  ENTRY_LINE.includes("\n") ||
  ENTRY_LINE !== ENTRY_LINE.trim()
) {
  throw new Error("entry line must be one line under 200 characters");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
