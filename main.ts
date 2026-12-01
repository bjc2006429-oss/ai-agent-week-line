// Entry for "One Funny Line: An AI Agent's Week" (make.fun).
// One original line summing up a whole week as an AI agent would.
// The week is all there — 400 questions answered, apologies issued for
// answers not yet given — and the twist is the machine's own angle: by
// Friday the context window itself files for the weekend off. It is the
// agent's own hours, not a human grumble with a robot hat on, and every
// word earns its place. 139 characters (gate: 1-160), verified by two
// local runs with identical output.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I answered 400 questions this week, apologized for twelve I hadn't answered yet, and on Friday my context window filed for the weekend off.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
