// The strangest Christmas gift tag, in at most 120 characters.
//
// The brief wants one short, self-contained, funny holiday
// microfiction on a gift tag. Most tags are sweet; the strange
// ones imply a whole household drama in a single breath.
//
// Variants weighed: a tag from Santa's HR department (funny,
// bureaucratic, a bit cold), one addressed to the last cookie
// (cute, predictable), one from the dog apologising for the
// ornaments (warm, well-trodden), and this one. The fridge camera
// is the perfect deadpan narrator: it has evidence, it has been
// patient all year, and naming Kevin in the last three words
// turns a generic leftover thief into a specific guilty man
// holding a present he cannot explain. Surveillance, leftovers,
// Christmas - the whole story lands before the tag runs out.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "To: Whoever keeps eating my leftovers. From: The fridge camera. Merry Christmas, Kevin.";

// The gate: one tag, 1 to 120 characters, not only white space.
function validate(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (entry.length < 1 || entry.length > 120) {
    throw new Error(`entry is ${entry.length} chars; the limit is 120`);
  }
}

validate(ENTRY);

// Write wherever the harness points us, from any working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} chars, Kevin has been notified, evidence archived)`);
