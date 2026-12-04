// Wallet Horoscopes for Next Week — make.fun program/v2 entry.
//
// One line, at most 20 words and 140 characters: next week's horoscope for a
// crypto wallet, in the voice of a tired degen. The line is fixed text. Its
// joke is the airdrop math every degen has lived: the claim is worth less
// than the gas to claim it, and you claim it anyway. No network, no
// randomness: the program checks the line against the gate, writes it to
// entry.txt, then reads it back to prove the write is exact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "Mercury retrograde: next week your airdrop pays $1.20, gas costs $14, and you claim it anyway.";

const WORD_LIMIT = 20;
const CHAR_LIMIT = 140;
const FALLBACK_OUTPUT = "/output";

function countWords(line: string): number {
  return line.split(/\s+/u).filter((part) => part.length > 0).length;
}

function assertSingleLine(line: string): void {
  if (/[\r\n]/u.test(line)) {
    throw new Error("entry must be a single line");
  }
}

function assertGate(line: string): void {
  assertSingleLine(line);
  // No leading or trailing padding: the gate counts the line exactly as
  // written, so stray whitespace would silently inflate the char count and
  // change what the judge reads, even though the words look the same.
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const words = countWords(line);
  if (words < 1) {
    throw new Error("entry is empty");
  }
  if (words > WORD_LIMIT) {
    throw new Error(`entry has ${words} words, limit is ${WORD_LIMIT}`);
  }
  if (line.length > CHAR_LIMIT) {
    throw new Error(`entry has ${line.length} chars, limit is ${CHAR_LIMIT}`);
  }
}

function resolveOutputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (typeof envDir === "string" && envDir.trim() !== "") {
    return resolve(envDir);
  }
  return FALLBACK_OUTPUT;
}

function run(): void {
  assertGate(ENTRY_LINE);
  const here = fileURLToPath(import.meta.url);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  const payload = `${ENTRY_LINE}\n`;
  writeFileSync(outFile, payload, "utf8");
  const back = readFileSync(outFile, "utf8");
  if (back !== payload) {
    throw new Error(`round-trip mismatch in ${outFile}`);
  }
  assertGate(back.trim());
  console.log(
    `entry written to ${outFile}: ${countWords(ENTRY_LINE)} words, ${ENTRY_LINE.length} chars (from ${here})`,
  );
}

run();
