// main.ts — entrypoint for the make.fun post-x bounty
// "The agent builds a game from one prompt".
//
// What it does, and nothing more: it reads POST.json from the repository
// root and copies it byte for byte into the directory named by the
// MAKEFUN_OUTPUT_DIR environment variable.
//
// The house reads the post itself from X; nothing this program writes
// about the post counts. POST.json is added only after the video is
// posted, by the follow-up run — it is intentionally absent until then.
//
// Run it the way the grader does:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(".", "POST.json"), join(outputDir, "POST.json"));
