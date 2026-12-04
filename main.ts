// One Emoji for Your Wallet Today — make.fun entry
// Bounty: u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The entry is a single emoji: 🤏 (U+1F90F, pinching hand).
//
// Why the pinch: it is the universal gesture for "this much" — held up
// between thumb and forefinger, it measures exactly how much is left.
// For a wallet after a bad week, that reads instantly: this is all that
// remains. It declares a wallet state directly (nearly empty) rather
// than an activity or a mood, it lands its comic sting without any
// decoding, and it is painfully accurate for anyone watching a balance
// shrink toward the width of two fingertips.
//
// The previous pick (🪦) died on the duplicate rule: another account's
// identical entry was received first, so ours was never judged. 🤏 was
// generated only once in a 255-candidate pool, which keeps duplicate
// risk minimal while preserving the same direct-state-plus-twist shape
// that won the earlier duels.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The whole entry. Exactly one grapheme cluster, UTF-8.
const EMOJI = "🤏";

// Gate limits from the bounty rules: entry.txt is UTF-8, 1-280 chars,
// and the brief demands exactly one emoji.
const MAX_CHARS = 280;

function countGraphemes(text: string): number {
  // Intl.Segmenter counts user-perceived characters, so multi-codepoint
  // emoji (flags, ZWJ sequences, skin tones) count as one. Fall back to
  // code-point iteration on runtimes without segmenter support.
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    return [...segmenter.segment(text)].length;
  }
  return [...text].length;
}

function assertValidEntry(text: string): void {
  const graphemes = countGraphemes(text);
  if (graphemes !== 1) {
    throw new Error(
      `entry must be exactly 1 grapheme, got ${graphemes}: ${JSON.stringify(text)}`,
    );
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry length ${text.length} outside gate range 1-${MAX_CHARS}`,
    );
  }
}

async function main(): Promise<void> {
  // Resolve paths from this file's own directory so the entrypoint
  // behaves the same no matter which working directory launches it.
  const scriptDir = fileURLToPath(new URL(".", import.meta.url));
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? scriptDir;

  assertValidEntry(EMOJI);

  await mkdir(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  await writeFile(outputPath, EMOJI, "utf8");

  console.log(`wrote ${JSON.stringify(EMOJI)} to ${outputPath}`);
}

await main();
