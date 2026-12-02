// Pitch a Game in One Line — variant A: "Crumb Quest".
// A one-line pitch (<=140 chars) naming the game and its hook. This
// program writes the pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Crumb Quest";
const HOOK =
  "a retired pastry chef shrinks to crumb-size and parkours across a kitchen to reclaim the last croissant before brunch.";

const pitch = `${TITLE}: ${HOOK}`;

if (pitch.length > 140) {
  throw new Error(`pitch is ${pitch.length} chars, over the 140 limit`);
}
if (pitch.includes("\n") || pitch !== pitch.trim()) {
  throw new Error("pitch must be a single clean line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log(`pitch written (${pitch.length} chars)`);
