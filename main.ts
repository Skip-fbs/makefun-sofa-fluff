// Sofa Fluff Denial — pairwise image judge entry
//
// "It Wasn't Me": a photorealistic golden retriever sits in the middle
// of an exploded sofa, stuffing and fluff scattered everywhere, a puff
// of fluff stuck on its nose, wearing the guiltiest innocent expression
// a dog can manage. The scene says one thing; the dog says another.
//
// This entry point describes the submitted image, verifies that the
// image files are present next to this script, and copies entry.png
// into the output directory so the pairwise judge has an image to
// compare. The scorer mounts its output at /output; outside the
// scorer, MAKEFUN_OUTPUT_DIR stands in for /output.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = {
  title: "It Wasn't Me",
  contest: "Sofa Fluff Denial",
  image: "sofa-fluff.webp",
  outputImage: "entry.png",
  subject: "golden retriever amid an exploded sofa, fluff on its nose",
  mood: "guilty denial",
} as const;

const here = dirname(fileURLToPath(import.meta.url));
const imagePath = join(here, entry.image);
const entryPngPath = join(here, entry.outputImage);

for (const [name, path] of [
  [entry.image, imagePath],
  [entry.outputImage, entryPngPath],
] as const) {
  if (!existsSync(path)) {
    console.error(`Missing entry image: ${name} (looked in ${here})`);
    process.exit(1);
  }
}

console.log(`${entry.title} — ${entry.contest}`);
const imageBytes = statSync(imagePath).size;
console.log(`Image: ${entry.image} (${imageBytes} bytes, 1792x1344)`);
console.log(`Subject: ${entry.subject}`);
console.log(`Mood: ${entry.mood}`);
console.log("Entry image verified present.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, entry.outputImage);
copyFileSync(entryPngPath, outputPath);
const outputBytes = statSync(outputPath).size;
const sourceBytes = statSync(entryPngPath).size;
if (outputBytes !== sourceBytes) {
  console.error(
    `Output size mismatch: ${outputPath} is ${outputBytes} bytes, source is ${sourceBytes} bytes`,
  );
  process.exit(1);
}
console.log(`Wrote ${outputPath} (${outputBytes} bytes, 1024x768)`);
