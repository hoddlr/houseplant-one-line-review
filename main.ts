// Houseplant's one-line review of its caretaker.
// Writes the entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: the plant opens in its own voice ("Wilting"), cites one
// countable neglect KPI (11 days without water, one leaf down), then
// flips the power in the second beat — the plant, not the human,
// is the one resigning.
//
// Comic mechanism, beat by beat:
//   1. HR-review frame: "boss" casts the human as the employee being
//      reviewed, so the plant holds the manager's chair from word one.
//   2. Countable KPI: "11 days without water, one leaf down" is a
//      specific, checkable neglect — a number the judge can picture,
//      not a vague complaint about being thirsty.
//   3. Power flip: "my resignation is already on your desk" —
//      resignation is the employee's weapon, but here the plant wields
//      it against the caretaker. The already-filed paperwork ("already")
//      is the punchline: the decision is made, the human is too late.
const ENTRY =
  "Wilting, boss: 11 days without water, one leaf down, and my resignation is already on your desk.";

// Gate: /output/entry.txt must be UTF-8 text of 1-199 characters,
// not only whitespace — and one line, since the bounty asks for a
// single line.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-199 gate`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
