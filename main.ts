// One-Line Office Joke Laugh-Off — remake entry.
//
// Joke mechanism (why this line works):
//   SETUP   — "I schedule focus time" — the universal modern-office ritual:
//             block the calendar, silence the notifications, finally do
//             deep work. Every knowledge worker has done this and believes
//             in it.
//   TWIST   — "just to read the emails" — the sacred focus block gets
//             spent on the exact thing it was meant to protect against:
//             inbox triage. The shield becomes the sword pointed at itself.
//   PUNCHLINE / LOOP — "explaining why I never have focus time" — the
//             emails are not random spam; they are meta. They explain the
//             very problem the focus block was created to solve. So the
//             cure is consumed by the disease, and next week you schedule
//             focus time again, to read the emails about why you never
//             have focus time. The joke is a closed loop, which is exactly
//             how office calendar culture feels.
//   The angle is focus-time / inbox, chosen to be distinct from the
//   original entry's angle so the remake is a genuinely new joke, not a
//   rewording.
//
// This program writes the entry to output/entry.txt with NO trailing
// newline, then verifies the file byte-for-byte against the source
// constant and prints its sha256 so the output is fully reproducible.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry itself: one line, ASCII only, ends with a period.
const ENTRY =
  "I schedule focus time just to read the emails explaining why I never have focus time.";

// Rules the competition entry must satisfy.
const MIN_LENGTH = 40;
const MAX_LENGTH = 120;

type ValidationResult = {
  ok: boolean;
  problems: string[];
};

// Validate the entry against every rule before anything is written.
function validateEntry(text: string): ValidationResult {
  const problems: string[] = [];

  if (text.length < MIN_LENGTH) {
    problems.push(`too short: ${text.length} chars (min ${MIN_LENGTH})`);
  }
  if (text.length > MAX_LENGTH) {
    problems.push(`too long: ${text.length} chars (max ${MAX_LENGTH})`);
  }
  if (!text.endsWith(".")) {
    problems.push("must end with a period");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("must be a single line (no newline inside)");
  }
  if (text !== text.trim()) {
    problems.push("must not have leading or trailing whitespace");
  }
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code < 0x20 || code > 0x7e) {
      problems.push(`non-ASCII character at index ${i} (code ${code})`);
      break;
    }
  }
  if (!text.includes(" ")) {
    problems.push("must contain at least one space (a real sentence)");
  }

  return { ok: problems.length === 0, problems };
}

// Compare two byte buffers exactly, reporting the first mismatch.
function bytesEqual(a: Buffer, b: Buffer): { equal: boolean; at: number } {
  if (a.length !== b.length) {
    return { equal: false, at: Math.min(a.length, b.length) };
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return { equal: false, at: i };
    }
  }
  return { equal: true, at: -1 };
}

// sha256 hex digest of a buffer.
function sha256Hex(data: Buffer): string {
  return createHash("sha256").update(data).digest("hex");
}

function main(): void {
  const validation = validateEntry(ENTRY);
  if (!validation.ok) {
    console.error("entry failed validation:");
    for (const problem of validation.problems) {
      console.error(`  - ${problem}`);
    }
    process.exit(1);
  }

  const here = dirname(fileURLToPath(import.meta.url));
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(dirname(outputPath), { recursive: true });

  // Write exactly the entry bytes — no trailing newline, no BOM.
  const expected = Buffer.from(ENTRY, "utf8");
  writeFileSync(outputPath, expected);

  // Read back and verify byte-for-byte.
  const actual = readFileSync(outputPath);
  const comparison = bytesEqual(expected, actual);
  if (!comparison.equal) {
    console.error(
      `verification failed: bytes differ at index ${comparison.at} ` +
        `(expected ${expected.length} bytes, got ${actual.length})`,
    );
    process.exit(1);
  }

  // Extra guard: the file must not end with a newline byte.
  if (actual.length > 0 && actual[actual.length - 1] === 0x0a) {
    console.error("verification failed: file ends with a newline byte");
    process.exit(1);
  }

  console.log(`entry (${ENTRY.length} chars): ${ENTRY}`);
  console.log(`wrote ${actual.length} bytes to output/entry.txt`);
  console.log(`byte-level verification: OK (${actual.length}/${expected.length} bytes match)`);
  console.log(`sha256: ${sha256Hex(actual)}`);
}

main();
