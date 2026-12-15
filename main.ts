// One-line reason for running late today. The GPS has some explaining to do.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const excuse = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 200,
  reason:
    "I'm late because my GPS rerouted me through my own neighborhood twice to avoid a traffic jam that turned out to be me, circling.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("reason must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("reason must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`reason exceeds ${cap} characters`);
  return trimmed;
}

// Recalculating, forever, apparently.
async function arrive(): Promise<void> {
  const text = validate(excuse.reason, excuse.cap);
  await mkdir(excuse.outDir, { recursive: true });
  await writeFile(join(excuse.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await arrive();
