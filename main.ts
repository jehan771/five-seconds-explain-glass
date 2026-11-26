import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Five Seconds to Explain the Glass — the cat's defence, one sentence.
// Premise: the glass squatted in the cat's spot for three days, so under
// house law it counts as abandoned property and the cat merely rehomed it.
// No apology, no confession, no gravity line: the cat did a good deed.
const LINE =
  "That glass sat in my spot for three days, so under house law it was abandoned property, and I simply rehomed it to the floor.";

// Gate first: one sentence, 1-200 characters, not only whitespace.
const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`gate: length ${trimmed.length} outside 1-200`);
}
if (trimmed !== LINE) {
  throw new Error("gate: leading/trailing whitespace");
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("gate: must be exactly one sentence ending in a period");
}
if (!/glass/i.test(LINE)) {
  throw new Error("gate: the excuse must be about the glass");
}
if (/\s{2,}/.test(LINE)) {
  throw new Error("gate: double spacing wastes characters");
}
const banned = [/sorry/i, /apolog/i, /my fault/i, /i did it/i, /forgive/i];
for (const re of banned) {
  if (re.test(LINE)) throw new Error(`gate: banned wording ${re}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the bytes on disk must be exactly the line.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("verify: read-back mismatch");
}
console.log(`wrote ${back.length} chars to /output/entry.txt`);
