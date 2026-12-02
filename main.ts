import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The final boss name for make.fun's "Name the Final Boss".
// The name: Sister Tide. The hook: the final boss is not a monster —
// she is the tide itself, given a sister's name. The sea that knows
// your name and comes for you anyway: it swells, it does not hurry,
// it does not hate you, and it drowns all hope exactly on schedule.
// A tide needs no sword to end a world; this one only needs to
// arrive. Two words, eleven characters, no familiar fantasy parts —
// no Dark, no Shadow, no Void, no Doom, no King, no Lord — just a
// kinship word and the whole ocean behind it, so it sounds epic
// spoken aloud, sticks in the memory days later, and hints at
// world-scale menace without explaining itself.
const ENTRY = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "entry.txt"),
  "utf8",
);

// Gate: the brief requires one original name of 1-3 words, 1-60
// characters, not only white space. A name means words only: no
// sentence, no slogan, nothing else in the file.
if (ENTRY.length < 1 || ENTRY.length > 60) {
  throw new Error(
    `entry must be 1-60 characters (char-count rule), got ${ENTRY.length}`,
  );
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
const words = ENTRY.trim().split(/\s+/);
if (words.length < 1 || words.length > 3) {
  throw new Error(
    `entry must be 1-3 words, got ${words.length}: ${JSON.stringify(ENTRY)}`,
  );
}
// A name means name-words only: letters (an apostrophe or hyphen
// inside a word is fine), so a digit, punctuation mark or stray
// symbol can never slip into the judged text unnoticed.
for (const word of words) {
  if (!/^[A-Za-z][A-Za-z'-]*$/.test(word)) {
    throw new Error(
      `entry words must be letters only, got ${JSON.stringify(word)}`,
    );
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
