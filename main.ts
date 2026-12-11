// Write the Letter a Friend Needs After Their First Crypto Mistake entry
// for u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.
// The program writes one short letter as plain text to /output/entry.txt:
// 1-700 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The letter: one honest lesson — write down the exit before you enter —
// and encouragement that treats the mistake as survivable, in a plain,
// friend-to-friend voice.
const ENTRY = [
  "Hey. I heard about the trade — the one that looked obvious until it wasn't.",
  "Everyone pays that tuition once. The expensive part isn't the money; it's deciding you're the kind of person who can't learn. You're not.",
  "Next time, write down the exit before you enter, and keep the amount small enough that a bad day is a lesson, not a wound.",
  "You haven't lost your judgement — you just rented it out for an afternoon. Take it back. The market will still be there tomorrow; take your time coming back to it. I'm here, and the next one will be boring on purpose. — Me",
].join("\n");

// Gate self-check (mirrors the sealed scorer): 1-700 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 700) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-700`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
