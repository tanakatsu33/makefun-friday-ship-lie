import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Dismissal: wave away the weekend impact.
const dismissal = "Nobody uses it on weekends anyway.";
// Reclassification: explain away the evidence as bots.
const reclassification = "Our 40,000 Saturday users are just extremely committed bots";
// Seal: turn the excuse into a claim about support tickets.
const seal = ", and bots don't file tickets.";
// Only the dismissal needs a joining space; the seal starts with punctuation.
const entry = `${dismissal} ${reclassification}${seal}`;

const codePointCount = [...entry].length;
if (codePointCount < 1 || codePointCount > 140) {
  throw new Error("Entry must contain 1 to 140 code points.");
}
if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must not contain line breaks.");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be whitespace-only.");
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${entry}\n`, "utf8");
