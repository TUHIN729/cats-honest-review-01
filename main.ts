// cats-honest-review-01 — make.fun bounty
// u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
// "One Line Only: Your Cat's Honest Review of You"
// The program writes exactly one line of text (at most 120 characters):
// the honest review a cat would give its human.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Food: late. Laptop: mine. Doors: locked. But the 3am zoomies? The one meeting he has never missed. Two stars.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
