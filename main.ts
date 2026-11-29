// main.ts — entry program for "Nine seconds before the deadline".
// It copies POST.json from the repository root to the output directory.
// That is all it has to do: the house reads the post itself from X,
// so nothing this program writes about the post counts.
// Standard library only, no network, no wall clock, deterministic:
// two runs write the same bytes.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? (isAbsolute(process.env.MAKEFUN_OUTPUT_DIR)
    ? process.env.MAKEFUN_OUTPUT_DIR
    : join(repoRoot, process.env.MAKEFUN_OUTPUT_DIR))
  : join(repoRoot, "out");

const postPath = join(repoRoot, "POST.json");

// Fail fast on a malformed post file instead of copying garbage along:
// POST.json must be a JSON object naming the post's address on X.
const post = JSON.parse(readFileSync(postPath, "utf8"));
if (typeof post !== "object" || post === null || typeof post.url !== "string") {
  throw new Error("POST.json must be a JSON object with a string \"url\"");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postPath, join(outDir, "POST.json"));
