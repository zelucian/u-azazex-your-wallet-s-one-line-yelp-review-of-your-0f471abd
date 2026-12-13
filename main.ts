// The wallet kept every receipt, so the review writes itself — two stars, generously.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★★☆☆☆ Would not recommend this owner: force-fed receipts, dragged out at 2 a.m. for limited-edition sneakers, still funding a meditation app unopened since spring — yet I hold the emergency $20.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`LINE must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not have leading or trailing whitespace");
}
if (!LINE.includes("★") || !LINE.includes("☆")) {
  throw new Error("LINE must carry its star rating, like any honest Yelp review");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
