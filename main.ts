// One Line, Real Laughs: Life With AI Assistants — writes the champion line.
// Gate: /output/entry.txt must be UTF-8, 1-140 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const habit = "I've started saying 'make it shorter'";
const moment = "to my partner's dinner stories";
const punch = "then waiting for them to regenerate";

const GATE_MIN = 1;
const GATE_MAX = 140;

const line = `${habit} ${moment}, ${punch}.`;

// Audit-hardened validation: single line, inside the gate, punch intact.
if (
  line.length < GATE_MIN ||
  line.length > GATE_MAX ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  !line.endsWith("regenerate.")
) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

// Deterministic: same line every run, no network, no dependencies.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${line.length} chars`);
