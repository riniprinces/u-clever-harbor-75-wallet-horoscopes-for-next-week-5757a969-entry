// Wallet Horoscopes for Next Week — make.fun program/v1 entry.
//
// The entry is a single-line horoscope for a crypto wallet staring
// down next week. The joke works in three beats, one per authority
// the reader is trapped between:
//
//   1. "Mercury retrograde in your portfolio" — the astrology beat.
//      Retrograde is the classic cosmic excuse for everything going
//      wrong, and here it lands on the portfolio itself, as if the
//      planets had a position in the wallet.
//   2. "the stars say hold, the chart says sell" — the trading beat.
//      Two oracles, opposite advice. Every degen has lived this exact
//      contradiction: the horoscope and the candlesticks cannot both
//      be right, yet both feel authoritative at 2 a.m.
//   3. "and your rent says both are wrong" — the punchline. Rent is
//      the only signal with a due date. It does not care about
//      Mercury or moving averages; it just needs paying, and that is
//      why the line is painfully true instead of merely clever.
//
// The program below builds that line from its three clauses, checks
// it against the program/v1 gate (one line, 1–140 characters, at most
// 20 words, never only whitespace, no newline anywhere), and writes
// it to the literal path /output/entry.txt. Only node:fs is used.

import * as fs from "node:fs";

const ASTROLOGY_CLAUSE = "Mercury retrograde in your portfolio:";
const SIGNALS_CLAUSE =
  "the stars say hold, the chart says sell,";
const PUNCHLINE_CLAUSE = "and your rent says both are wrong.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;
const MAX_WORDS = 20;

const HOROSCOPE = [
  ASTROLOGY_CLAUSE,
  SIGNALS_CLAUSE,
  PUNCHLINE_CLAUSE,
].join(" ");

function wordCount(text: string): number {
  const words = text.trim().split(/\s+/).filter((w) => w.length > 0);
  return words.length;
}

function assertSingleLine(line: string): void {
  if (line.length === 0) {
    throw new Error("entry is empty");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line with no newline");
  }
}

function assertWithinLimits(line: string): void {
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} chars, over the ${MAX_CHARS}-char limit`,
    );
  }
  const words = wordCount(line);
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, over the ${MAX_WORDS}-word limit`);
  }
  console.log(`chars: ${line.length} / ${MAX_CHARS}, words: ${words} / ${MAX_WORDS}`);
}

function writeEntry(line: string): void {
  assertSingleLine(line);
  assertWithinLimits(line);
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(`wrote ${OUTPUT_PATH}`);
}

writeEntry(HOROSCOPE);
