// One line only: the Moon reviews Earth.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Four billion years pulling your tides, and you still gasp at the ocean — " +
  "lovely lights, though; the species staring back is my favourite.";
if (review.length > 139) throw new Error("entry too long: " + review.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review.length, review);
