// Moon reviews Earth, <=139. Old line 1752/3619 (tides/gasp/favourite) too lyrical, no verdict. Borrow board-top technique (number+parenthetical gripe), not wording.
// v2/new line chosen by pairwise elimination over 7 candidates;
// see ../candidates-v2.md for candidates and elimination reasons.
// Winning pattern: specific scene + numbers, ending twist, title = the line.
// Parent review: the star rating up front gives an instant verdict,
// the parenthetical compresses 4.5 billion years of grievances into
// one aside, and "ghosted me for Mars" lands the dating-app twist
// that the lyrical first version was missing. Kept at 121/139 chars
// so every clause earns its place; no padding to fill the limit.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 139;
const review =
  "★★★★☆ (4.5 billion years, same face, your tides) — you landed once, left footprints and a flag, then ghosted me for Mars.";
if (review.length > LIMIT) throw new Error("entry too long: " + review.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review.length, review);
