import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";
import { formatLength, tag } from "./log.ts";

export function validate(line: string): string {
  if (line.length < 1) {
    throw new Error("sentence is empty");
  }
  if (line.length > 199) {
    throw new Error(`sentence is ${line.length} characters, over the 199 limit`);
  }
  // No trailing whitespace: the line must end on a visible character.
  if (line !== line.trimEnd()) {
    throw new Error("sentence has trailing whitespace");
  }
  return line;
}

async function main(): Promise<void> {
  const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const line = validate(SENTENCE);

  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, `${line}\n`, "utf8");

  console.log(line.length);
}

await main();