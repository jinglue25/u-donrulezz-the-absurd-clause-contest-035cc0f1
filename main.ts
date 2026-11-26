import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const sourceUrl = import.meta.url;
const line = "Section 9,412: By blinking while reading this sentence, you agree to name your first houseplant after our CEO and water it with premium spring water only.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, `${line}\n`, "utf8");

const characterCount = readFileSync(entryPath, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(
    `${sourceUrl}: entry.txt must contain 1–200 characters after trimming; found ${characterCount}.`,
  );
}
