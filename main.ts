import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

import sentence from "./sentence.ts";

const OUT = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function fail(msg: string): never {
  console.error(`entry check failed: ${msg}`);
  process.exit(1);
}

function main(): void {
  if (/\s$/.test(sentence)) {
    fail("sentence has trailing whitespace");
  }
  const text = sentence.trim();
  if (text.length < 1 || text.length > 199) {
    fail(`length ${text.length} outside 1..199`);
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, text + "\n", "utf8");
  console.log(text.length);
}

main();