// Moon reviews Earth, <=139. Old line 1752/3619 (tides/gasp/favourite) too lyrical, no verdict. Borrow board-top technique (number+parenthetical gripe), not wording.
// v2/new line chosen by pairwise elimination over 7 candidates;
// see ../candidates-v2.md for candidates and elimination reasons.
// Winning pattern: specific scene + numbers, ending twist, title = the line.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "★★★★☆ (4.5 billion years, same face, your tides) — you landed once, left footprints and a flag, then ghosted me for Mars.";
if (review.length > 139) throw new Error("entry too long: " + review.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review.length, review);
