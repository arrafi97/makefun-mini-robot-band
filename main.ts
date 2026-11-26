// make.fun Mini entry: "Name the Robot Band"
// A tiny Node 22 program (standard library only, no network). It writes a
// single funny line of at most 200 characters to <output>/entry.txt and
// reports its length.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the band is "Ctrl+Alt+Defeat" — a name every keyboard user
// already knows by muscle memory. Its hit single has been buffering
// since 2019, which is both the robot's tragedy and the reason it
// somehow still slaps. The name and the song land together on first read,
// which is what the brief asks for.
const LINE =
  "Meet 'Ctrl+Alt+Defeat', the robot band whose hit single 'You Left Me On Read' has been buffering since 2019 — and somehow still slaps.";

// The bounty's gate: UTF-8 text, 1 to 200 characters, exactly one line,
// and not blank. Count code points, not UTF-16 units, so the em dash
// counts as one character.
function checkLine(text: string): number {
  const n = [...text].length;
  if (text.trim() === "" || n < 1 || n > 200 || text.includes("\n")) {
    throw new Error(`line must be one line of 1-200 characters, got ${n}`);
  }
  return n;
}

const chars = checkLine(LINE);

// Write the line. The output directory comes from $MAKEFUN_OUTPUT_DIR
// when set, otherwise /output. The file holds exactly the line — no
// trailing newline — so two runs always produce byte-identical files.
// A trailing newline would change the byte count, so there is none.
// The sealed scorer reads this file directly, so nothing else may be
// written into the output directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
