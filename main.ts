// One-Line Office Joke Laugh-Off — remake entry program (Node 22, standard library only).
//
// The competition asks for a single line: one original joke about office
// life. This program writes that line to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. The joke turns the modern "focus time" block into a
// closed loop: the only uninterrupted hour in the day is spent reading
// the inbox that explains why there is never an uninterrupted hour.
const jokeLine = "I schedule focus time just to read the emails explaining why I never have focus time.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
const targetPath = join(outputDir, "entry.txt");

writeFileSync(targetPath, jokeLine, "utf8");

const onDisk = readFileSync(targetPath, "utf8");
const byteCount = Buffer.byteLength(onDisk, "utf8");

// Gate checks, each one named so a failure says exactly which rule broke.
const checks: Array<[string, boolean]> = [
  ["character count within 1-200", onDisk.length >= 1 && onDisk.length <= 200],
  ["plain ASCII (bytes equal characters)", byteCount === onDisk.length],
  ["not only whitespace", onDisk.trim().length > 0],
  ["no leading or trailing whitespace", onDisk === onDisk.trim()],
  ["single line", !onDisk.includes("\n") && !onDisk.includes("\r")],
  ["on subject (office life: focus time/emails)", /focus time/i.test(onDisk) && /email/i.test(onDisk)],
  ["no printer cliche", !/printer/i.test(onDisk)],
  ["no Monday cliche", !/monday/i.test(onDisk)],
  ["no meetings-about-meetings angle (original entry)", !/meeting/i.test(onDisk)],
  ["ends with a period", onDisk.endsWith(".")],
  ["matches the entry line exactly", onDisk === jokeLine],
];
for (const [rule, ok] of checks) {
  if (!ok) throw new Error(`gate failed: ${rule}`);
}

// Byte-level read-back: the last byte must never be a newline.
const raw = readFileSync(targetPath);
if (raw.length !== byteCount || raw[raw.length - 1] === 0x0a) {
  throw new Error("verify: unexpected trailing byte in entry.txt");
}

console.log(
  `entry.txt written and verified: ${onDisk.length} chars, ${byteCount} bytes — ${onDisk}`,
);
