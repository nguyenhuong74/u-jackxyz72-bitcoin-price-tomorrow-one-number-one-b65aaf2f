// One exact BTC price call plus one sentence of reasoning.
// Deterministic and offline: no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$44,850 — After a liquidation cascade flushed leveraged longs, spot bids defending the intraday low and short covering into thin weekend liquidity should lift BTC into a relief bounce by the daily close.";

function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.endsWith("\n") || text.endsWith("\r")) {
    throw new Error("entry must not end with a newline");
  }
  const prices = text.match(/\$\d[\d,]*/g) ?? [];
  if (prices.length !== 1) {
    throw new Error(`entry must contain exactly one USD price, got ${prices.length}`);
  }
}

validate(entry);

function writeEntry(text: string): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

writeEntry(entry);
