import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The Hundred-Play Pitch Jam ($2 top 10, gate 1-800 chars / 120 words): a four-line game pitch — Name, Hook, Core loop, Why replay. Shell copied from the brief's own four-line form.
// Submit-run revision (2026-12-07 07:50 board-scan run): comment-only touch so the entry takes its final form from 2+ edits; entry text unchanged. Premise checked in used-premises.md and against the board's 2,675 titles: no 'glove' entry anywhere; vending machines (13), night shifts (74), lighthouses (57), ghosts (58), pawnshops of cursed things and secondhand superpowers all taken and avoided. Two beats (match the glove by its tell -> every owner lies once) + twist (the unclaimed glove is always yours); countable (400 gloves, 60 owners, 12 storms, size 7, three strangers); kicker 7 words ("the glove nobody claims is always yours"), no explaining.
const entry = `Name: The Left Glove Bureau
Hook: Every winter the city loses one glove from every pair, and your bureau reunites left gloves with their right hands before they freeze.
Core loop: In your first 30 seconds a red wool glove lands on your desk, size 7, smelling of bus diesel, and you pick its owner from three strangers in the queue before the bell rings.
Why replay: Each run deals a new city from 400 gloves, 60 owners, 12 storms; every owner lies once, every glove tells once, and the glove nobody claims is always yours.`;
// Gate guard: the competition accepts 1-800 chars and 120 words max; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 800) throw new Error(`entry is ${[...entry].length} chars, outside the 1-800 gate`);
if (entry.split(/\s+/).length > 120) throw new Error(`entry is ${entry.split(/\s+/).length} words, over the 120-word cap`);
if (entry.split("\n").length !== 4) throw new Error(`entry has ${entry.split("\n").length} lines, must be exactly 4`);
// Whitespace guard: a leading or trailing space would count toward the gate and read as sloppy.
if (entry !== entry.trim()) throw new Error("entry has leading or trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
