// Seven-Day Desk-Break Plan — make.fun entry
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (grader sandbox),
// falling back to ./output/entry.txt for local runs.
// Gate: UTF-8 text, 1-1000 chars. Judge criteria in priority order:
//  1) 7-day plan, one <=5-min no-equipment routine/day: stretches, eye rest,
//     posture work, breathing reset.  2) Every move safe for an ordinary
//     office worker.  3) Exact moves, holds/reps, and time of day.
//  4) A beginner can follow it cold.  5) Eases eyes, posture, shoulders,
//     back and breathing. Eye rest + breathing close every day (stated once
//     in the header so each day's line stays specific and short).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = `7-DAY DESK-BREAK PLAN — 5 min/day, no equipment, at your desk in work clothes. Sit tall for every move; each day ends with eyes: look 20ft away 20s + 5 slow breaths. Move gently, stop if anything hurts.
Mon 9:30 — Neck (after first coffee): ear-to-shoulder hold 15s each side x2, chin tucks x10, slow half-circles x5 each way.
Tue 11:00 — Shoulders (mid-morning): rolls x10 each way, shrug-hold 5s x5, arms hang loose, shake out 10s.
Wed 13:30 — Back (after lunch): feet flat, seated twist hold 20s each side, chair cat-cow x8.
Thu 10:00 — Wrists (before a typing block): circles x10 each way, finger spreads x10, prayer stretch hold 15s.
Fri 15:00 — Chest (afternoon slump): hands clasped behind back, open chest 20s x2, blade squeeze x10.
Sat 10:30 — Legs (weekend desk time): stand, calf raises x10, seated march x20, ankle circles x10 each way.
Sun 16:00 — Reset (end of week): neck tilts 15s each side, shoulder rolls x10, seated twist 20s each side.`;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
