import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import assert from "node:assert/strict";
import { SENTENCE } from "./sentence.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

export function checkSentence(line: string): string {
  assert.ok(
    line.length >= MIN_LENGTH &&
      line.length <= MAX_LENGTH &&
      line === line.trimEnd(),
    `sentence must be ${MIN_LENGTH}-${MAX_LENGTH} characters with no trailing whitespace, got ${JSON.stringify(line)}`,
  );
  return line;
}

async function main(): Promise<void> {
  const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const line = checkSentence(SENTENCE);

  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, `${line}\n`, "utf8");

  console.log(line.length);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}