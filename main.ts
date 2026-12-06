// Call the Bitcoin number — make.fun entry
//
// Writes the entry (one definite Bitcoin price number for 00:00 UTC on
// 8 December 2026, followed by one sentence of reasoning, 1-280
// characters) to /output/entry.txt, where the sealed scorer reads it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "$42,800 at 00:00 UTC on 8 December 2026: Bitcoin's slide from $43,400 keeps grinding lower as leveraged longs keep getting flushed and no fresh spot bid has stepped in.";

// The gate only accepts 1-280 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim() === "") {
  throw new Error(`entry must be 1-280 non-whitespace characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
