// Drama Queen Houseplant — make.fun entry
// Writes one dramatic line, in the voice of a houseplant nobody has watered,
// to /output/entry.txt. Gate: 1 to 140 characters of UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day nine without water. I have written my will, forgiven no one, and left the good sunlight to the spider plant out of spite.";

const LIMIT = 140;
const MARGIN = 5;
if (LINE.length > LIMIT - MARGIN) {
  throw new Error(
    `Line is ${LINE.length} characters; must stay at or under ${LIMIT - MARGIN}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
