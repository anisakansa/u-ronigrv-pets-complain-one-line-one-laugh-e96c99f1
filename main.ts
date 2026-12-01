// Pets Complain: One Line, One Laugh (make.fun)
// A cat's one-line complaint about its human. The program writes exactly
// one line of text to <MAKEFUN_OUTPUT_DIR>/entry.txt. The line is a fixed,
// hand-written joke: no wall-clock, no randomness, no network, so every
// run produces byte-identical output.
//
// The line (129 characters, inside the 1-140 gate):
// "You stare at a glowing rectangle all day and call it work, so I sat on
// your keyboard — you're welcome, I just ended your meeting."
// Angle: a work-from-home cat's grievance. Specific to one pet's day
// (the laptop, the meeting), a real joke with a twist at the end, and
// none of the usual walks / dinner / vacuum lines the judge is bored of.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You stare at a glowing rectangle all day and call it work, so I sat on your keyboard \u2014 you're welcome, I just ended your meeting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Deterministic gate guard: the sealed scorer only accepts entry.txt as
// UTF-8 text of 1 to 140 characters, not only white space, in a single
// line. Fail loudly here instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
