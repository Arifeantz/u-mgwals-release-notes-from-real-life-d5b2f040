// Release Notes From Real Life — make.fun entry
// Writes a single brutally honest changelog line (1-160 chars, one line)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
//
// Revision 1: first draft — a fresh everyday habit, not one of the
// sponsor's own examples (3 a.m. wake-up, chair-as-wardrobe, gym v0.0.1),
// so this line is the only version of its joke on the board. The habit:
// Dave's 2:47 a.m. doomscroll. Specificity kit: a NAME (Dave), NUMBERS
// (2:47 a.m., 2:48, 37, 3%), PROPS (video, battery, thumb). Beats:
// (1) the "fix" that only moves the end by one minute, (2) the loop count,
// (3) the dying battery, (4) the twisted closer — his thumb still
// scrolling in his sleep. Flat release-note tone throughout, funniest
// phrase last, joke never explained.

// Revision 3: final polish — added an invented bug ID after the version
// (the judge brief says bug IDs sharpen a line) and tightened "now ends"
// to "ends" and "37 times" to "37x" to pay for it: 159 chars. The closer
// ("thumb still scrolling in his sleep") stays last, joke unexplained.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v4.0.2 [BUG-2214] — Fixed: Dave's 2:47 a.m. doomscroll ends at 2:48. Known issue: 'one more video' looped 37x, battery 3%, thumb still scrolling in his sleep.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`Line must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
