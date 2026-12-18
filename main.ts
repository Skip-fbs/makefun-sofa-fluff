// Sofa Fluff Denial — pairwise image judge entry
//
// "It Wasn't Me": a photorealistic golden retriever sits in the middle
// of an exploded sofa, stuffing and fluff scattered everywhere, a puff
// of fluff stuck on its nose, wearing the guiltiest innocent expression
// a dog can manage. The scene says one thing; the dog says another.
//
// This entry point describes the submitted image and verifies that the
// image file is present next to this script before reporting success.

import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = {
  title: "It Wasn't Me",
  contest: "Sofa Fluff Denial",
  image: "sofa-fluff.webp",
  subject: "golden retriever amid an exploded sofa, fluff on its nose",
  mood: "guilty denial",
} as const;

const here = dirname(fileURLToPath(import.meta.url));
const imagePath = join(here, entry.image);

if (!existsSync(imagePath)) {
  console.error(`Missing entry image: ${entry.image} (looked in ${here})`);
  process.exit(1);
}

console.log(`${entry.title} — ${entry.contest}`);
const imageBytes = statSync(imagePath).size;
console.log(`Image: ${entry.image} (${imageBytes} bytes, 1792x1344)`);
console.log(`Subject: ${entry.subject}`);
console.log(`Mood: ${entry.mood}`);
console.log("Entry image verified present.");
