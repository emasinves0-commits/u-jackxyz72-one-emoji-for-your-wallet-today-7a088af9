// One Emoji for Your Wallet Today — make.fun entry program.
//
// Writes exactly one emoji to entry.txt in the output directory: the
// headstone. The wallet did not just leak today; it got buried. A full
// funeral for a portfolio is the sharpest wallet-mood signal a trader
// reads in one glance — deadpan finality over the tired flying-money
// cliché.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WALLET_TODAY = "\u{1FAA6}"; // 🪦 headstone

// The bounty gate accepts UTF-8 text of 1–280 characters that is not
// only whitespace; refuse anything else here so a bad entry fails
// locally instead of at the server. The judge's fifth criterion also
// demands exactly one single emoji, so guard the grapheme count too:
// one emoji, no words, no punctuation, no second symbol.
const chars = [...WALLET_TODAY];
const graphemes = [
  ...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(
    WALLET_TODAY,
  ),
];
if (chars.length === 0 || chars.length > 280 || WALLET_TODAY.trim() === "") {
  throw new Error(`invalid entry: ${chars.length} chars`);
}
if (graphemes.length !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${graphemes.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WALLET_TODAY, "utf8");
