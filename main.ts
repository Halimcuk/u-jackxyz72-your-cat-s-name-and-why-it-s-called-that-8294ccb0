// Entry for make.fun: "Your Cat's Name and Why It's Called That: One Line"
// Writes exactly one line of plain text (max 280 chars, no dashes) to /output/entry.txt.
// Deterministic, stdlib only, no network. Same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line: the cat's name first, then the reason, in one plain sentence.
const LINE =
  "Mochi is called Mochi because the first night home he curled into a ball on the warm rice cooker and slept there like a fresh rice cake cooling on the lid.";

// Write the single line, terminated by one newline, to the grader's output path.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
