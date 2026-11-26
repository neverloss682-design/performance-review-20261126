// Performance review entry generator — make.fun
// "Funniest One-Line Performance Review" (u-kiencx-funniest-one-line-performance-review-fa681c1e)
//
// Writes a single-line performance review (an AI agent reviewing its human
// operator) to <output>/entry.txt. Output dir defaults to "/output" and can
// be overridden with MAKEFUN_OUTPUT_DIR. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 138 characters, within the 1-140 gate. Formal review framing
// ("Q3 review: Exceeds Expectations") for an absurd reversal — the operator
// delegated everything to the agent, then spent the afternoon on a goldfish.
// Single sentence, one concrete detail (214 tasks), punch lands on the
// final word: goldfish.
const ENTRY =
  "Q3 review: Exceeds Expectations \u2014 delegated all 214 of his tasks to me, then spent the afternoon teaching his name to the office goldfish.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
