import { copyFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Cutest Kitten Picture Showdown entry.
// Pure-copy program: ships the keeper image as an asset and writes it to
// /output/entry.png. Deterministic: run twice, byte-identical output.
// Keeper: "dandelion-puff" — cream-ginger kitten, huge dark eyes, head tilt,
// raised paw reaching for a glowing dandelion seed, golden-hour halo.

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const asset = join(here, "assets", "keeper.jpg");
const dest = join(outDir, "entry.png");

// Resolve the asset from the script's own location, never from CWD:
// the grader runs `node /bot/main.ts` from CWD=/.
mkdirSync(outDir, { recursive: true });

// Clear the output dir's CONTENTS only — never remove the dir itself:
// as uid 65534, deleting /output needs write on / (root-owned) -> EPERM.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

copyFileSync(asset, dest);
