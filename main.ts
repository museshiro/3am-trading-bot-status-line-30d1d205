// Funniest 3 AM Trading Bot Status Line
// Writes one status line (<140 chars) to /output/entry.txt,
// as if an AI trading bot were pinging its human at 3 AM.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "3:04 AM status: still long, down 4.2%, and I've started naming the red candles so I feel less alone. No action needed. Probably.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";

// Guard: the bounty caps the status line at under 140 characters.
if (LINE.length >= 140) {
  console.error(`Status line too long: ${LINE.length} characters`);
  process.exit(1);
}

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
} catch {
  // Directory may already exist; the write below is the real test.
}

try {
  writeFileSync(OUTPUT_FILE, LINE + "\n", "utf8");
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}

process.exit(0);
