import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = `Midnight Peanut-Honey Lacquer
Ingredients (4 total): 1 slice of bread, 1 tbsp peanut butter, 1 tsp honey, 1/4 tsp soy sauce.
1. Toast the bread until golden and crisp, about 2 minutes.
2. Stir the peanut butter, soy sauce and 1/2 tsp honey in a cup; spread over the hot toast.
3. Drizzle the remaining 1/2 tsp honey over the crunchy edges. Eat warm: salty roasted peanut under sticky honey ribbons.`;

const chars = [...ENTRY].length;
if (chars < 1 || chars > 600 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry failed the 1-600 character gate: ${chars} characters.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Post-write verification: re-read and confirm the written bytes are
// exactly the entry — no trailing newline, no CR, exact byte length.
// Fails loudly instead of silently shipping a corrupted entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error(
    `Written entry.txt does not match the entry byte-for-byte ` +
      `(wrote ${Buffer.byteLength(written)} bytes, expected ${Buffer.byteLength(ENTRY)}).`,
  );
}
