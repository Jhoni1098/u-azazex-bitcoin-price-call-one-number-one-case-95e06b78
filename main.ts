// Bitcoin Price Call: One Number, One Case
// Deterministic forecast for BTC/USD at 21:00 WIB (14:00 UTC), 5 December 2026.
// Grounded in the live market on 4 Dec 2026 ~14:25 UTC: BTC ~$51,900 after
// Thursday's ~10% quantum-scare crash (close $52,761, intraday low $50,100),
// with $50,000 tested and held twice and a bounce back above $52,000.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORECAST =
  "BTC/USD: $53,250 at 21:00 WIB, 5 Dec 2026. After Thursday's 10% quantum-scare crash (close $52,761, low $50,100), BTC twice held $50k and bounced to $52,000 — an oversold dip-buying rebound toward the $53,500 intraday high. A close below $50,000 voids it.";

const here = dirname(fileURLToPath(import.meta.url));

const MAX_CHARS = 280;

function main(): void {
  // Gate: the competition accepts only 1–280 characters of non-blank text.
  const length = [...FORECAST].length;
  if (FORECAST.trim().length === 0 || length > MAX_CHARS) {
    throw new Error(
      `Forecast is ${length} characters; must be 1–${MAX_CHARS}.`,
    );
  }
  console.log(FORECAST);
  console.log(`(${length} characters)`);
  // Best-effort record next to the source: the grader runs with /bot
  // read-only, so a failed repo write must never fail the run.
  try {
    writeFileSync(join(here, "entry.txt"), FORECAST + "\n", "utf8");
  } catch {
    // entry.txt is already committed in the repo; /output is the record.
  }
  // The grader reads /output/entry.txt; write there too when possible.
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", FORECAST + "\n", "utf8");
  } catch {
    // /output may not exist outside the grading sandbox; entry.txt is the record.
  }
}

main();
