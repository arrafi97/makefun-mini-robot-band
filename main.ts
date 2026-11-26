// Name the Robot Band — a make.fun Mini entry.
//
// The brief asks for a name for a robot band, in one line. This program
// prints the band's introduction poster-style: the band name, its hit
// single, and how long that single has been buffering. It checks the line
// against the bounty's gate (one line, 1–200 characters) and writes it to
// entry.txt.
//
// Node 22, standard library only, no network, no dependencies.
import * as fs from "node:fs";
import * as path from "node:path";

// The band's poster details. The name is a keyboard shortcut every
// computer user already knows by muscle memory; the hit single has been
// buffering since 2019, which is both the robot's tragedy and the reason
// it somehow still slaps. Name and song land together on first read.
const BAND_NAME = "Ctrl+Alt+Defeat";
const HIT_SINGLE = "You Left Me On Read";
const BUFFERING_SINCE = 2019;

// The poster details must be real values: a blank band name or single
// would ship a broken introduction, and the buffering year has to be a
// year in the past, not a typo like 2109.
if (BAND_NAME.trim() === "" || HIT_SINGLE.trim() === "") {
  throw new Error("band name and hit single must not be blank");
}
if (!Number.isInteger(BUFFERING_SINCE) || BUFFERING_SINCE < 2000 || BUFFERING_SINCE > 2026) {
  throw new Error(`buffering year looks wrong: ${BUFFERING_SINCE}`);
}

// The introduction line, built from the poster details. Kept as a
// function so the pieces stay separate from the sentence that joins them.
function announce(band: string, single: string, since: number): string {
  return (
    `Meet '${band}', the robot band whose hit single '${single}' ` +
    `has been buffering since ${since} — and somehow still slaps.`
  );
}

const LINE = announce(BAND_NAME, HIT_SINGLE, BUFFERING_SINCE);

// Count characters as Unicode code points by walking the string one code
// point at a time. Surrogate pairs (emoji, some punctuation) count once,
// which is what the bounty gate means by "characters".
function countCodePoints(text: string): number {
  let total = 0;
  for (const _ch of text) {
    total += 1;
  }
  return total;
}

// The bounty's gate: UTF-8 text, exactly one line, 1–200 characters, not
// blank. Returns the character count when the line passes.
function enforceGate(text: string): number {
  const chars = countCodePoints(text);
  if (text.trim().length === 0) {
    throw new Error("band introduction must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("band introduction must fit on one line");
  }
  if (chars < 1 || chars > 200) {
    throw new Error(`band introduction must be 1-200 characters, got ${chars}`);
  }
  return chars;
}

// Where the sealed scorer looks: $MAKEFUN_OUTPUT_DIR when set, /output
// otherwise. The folder is created when it does not exist yet.
function destination(): string {
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(folder, { recursive: true });
  return path.resolve(folder, "entry.txt");
}

const characters = enforceGate(LINE);
const target = destination();
// Exactly the line and nothing else — no trailing newline — so two runs
// always produce byte-identical files. The byte length is checked with a
// TextEncoder so what is written is exactly what was counted.
const encoded = new TextEncoder().encode(LINE);
fs.writeFileSync(target, encoded);
// Read the file back and compare bytes: the sealed scorer reads this
// file, so a mismatch must fail loudly instead of passing silently.
const writtenBack = fs.readFileSync(target);
if (!writtenBack.equals(Buffer.from(encoded))) {
  throw new Error("entry.txt does not match the checked line");
}
console.log(
  `band introduction written: ${characters} chars, ${encoded.length} bytes -> ${target}`,
);
