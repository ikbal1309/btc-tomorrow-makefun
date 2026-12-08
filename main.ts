// BTC Tomorrow: Sharpest Price Call Wins — the hand-in program for the
// make.fun "BTC Tomorrow: Sharpest Price Call Wins" bounty.
// https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94
//
// The bounty asks for one or two sentences predicting tomorrow's
// (9 December 2026) BTC price, naming the single key catalyst behind
// the move and an exact invalidation level where the call is dead.
// A house judge compares the calls two at a time and picks the
// sharper one: committed direction and price path, concrete
// invalidation, one coherent thesis, a catalyst that can realistically
// move BTC inside 24 hours. This program writes exactly that text to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when run
// locally), after validating it against the bounty gate: 1-400
// characters, not only white space.
//
// The model — the Quantum-Relief Midpoint Breakout Model, computed in
// code from market data observed 2026-12-08 ~00:30 UTC (07:30 WIB):
//   * 2026-12-02 daily close:     $59,633 (CoinGecko daily sample)
//   * Saturday 2026-12-06 low:    $40,800 (TradingView/Bitstamp,
//     the weekend capitulation low; CoinDesk: weakest since Jan 2024)
//   * Monday 2026-12-07 high:     $48,767 (Binance BTC/USDT)
//   * Monday 2026-12-07 close:    $47,185 (Binance BTC/USDT)
//   * Weekly close (Bitstamp):     $46,390 (Cointelegraph)
//   * Spot at observation:         ~$47,774 (Oreum hourly close)
//   The crash leg runs $59,633 -> $40,800, an $18,833 drop. The
//   rebound off the low already reclaimed the 38.2% retracement
//   ($47,994) and probed Monday's high at $48,767, with spot at
//   observation (~$47,774) holding above the 38.2% level, so the
//   rally is intact rather than fading. The catalyst is
//   the easing of the quantum-encryption scare that caused the
//   weekend crash (CoinDesk/Cointelegraph, 7 Dec): AI firms played
//   down the encryption threat, and BTC rebounded as much as 19.4%
//   off Saturday's low. With the scare fading, the relief rally has
//   one more leg: the call is the midpoint of Monday's high
//   ($48,767) and the 50% retracement of the crash leg ($50,217),
//   i.e. $49,492 — a clean break above Monday's high, short of the
//   halfway-back level. No round number, no hedge words, no range.
//   The call dies below $46,390, the weekly close: lose that and
//   the rebound was a dead-cat bounce, not a relief rally.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Market inputs observed 2026-12-08 ~00:30 UTC (see header).
const CRASH_HIGH = 59633; // 2026-12-02 daily close, USD
const SAT_LOW = 40800; // Saturday 2026-12-06 capitulation low, USD
const MON_HIGH = 48767; // Monday 2026-12-07 high, USD
const WEEKLY_CLOSE = 46390; // Bitstamp weekly close, USD

// Format a whole-dollar amount with a thousands separator.
function fmt(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// 50% retracement of the crash leg, measured up from the low.
const fib50 = SAT_LOW + 0.5 * (CRASH_HIGH - SAT_LOW);

// The call: the midpoint of Monday's high and the 50% retracement.
const call = Math.round((MON_HIGH + fib50) / 2);

const text =
  `Tomorrow BTC breaks $${fmt(call)} as the quantum-fear relief rally ` +
  `extends past Monday's $${fmt(MON_HIGH)} high toward the 50% retracement ` +
  `of the crash at $${fmt(Math.round(fib50))}; dead below $${fmt(WEEKLY_CLOSE)}, ` +
  `the weekly close.`;

// Gate: 1-400 characters, not only white space, one or two sentences.
if (text.length < 1 || text.length > 400 || !text.trim()) {
  throw new Error(`entry length ${text.length} outside the 1-400 gate`);
}
const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`expected 1-2 sentences, found ${sentences.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text);
