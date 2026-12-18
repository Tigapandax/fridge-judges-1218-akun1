// thinking: The fridge reports to the family group chat, so it should sound
// like a tired witness filing an incident report, not a generic appliance.
// Anchoring on 2 AM and the fourth opening makes the scene instantly
// relatable: everyone has stared into a fridge hoping new food appeared.
// One sentence, clean and family-friendly, with the judgment saved for the
// final beat so the punchline lands without extra setup.
// thinking_revised: The draft only stated the obvious (no new food), which
// anyone could write. Revised to give the fridge a judgmental theory of
// motive: he is not hungry, he is seeking forgiveness from the specific
// leftover chicken he keeps revisiting. "in 20 minutes" sharpens the
// incident-report timing, and the clipped final sentence "It does not."
// is the deadpan verdict the whole message builds toward.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 180;
const entry =
  "Family chat, 2 AM, fourth opening in 20 minutes: he's not hungry, he's checking if the leftover chicken forgives him yet. It does not.";

if (entry.length < 1 || entry.length > CAP) {
  throw new Error(`entry length ${entry.length} outside 1..${CAP}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars: ${entry.length}/${CAP}`);
