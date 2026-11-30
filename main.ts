// main.ts — "Melody in Frame: Show Your SYMPHONY Prelude Notes"
//
// program/v1 entry: the sandbox has no network, so this program ships
// the finished capture (assets/entry.png, rendered from capture/ with
// headless Chromium — see README) and writes it to /output/entry.png.
// The gate wants a whole PNG or JPEG, at most 1 MiB, 1024x1024 px.
//
// The image shows the SYMPHONY "Your Melody" card for Prelude sheet
// #101 (holder kou4.ai, 0xc1e079…680bc6): Melody No. 101 and the
// eight notes below, derived by the site's public recipe — keccak-256
// of the 20 address bytes, note i = SCALE[b[i] mod 10] over
// [C4 D4 E4 G4 A4 C5 D5 E5 G5 A5], b[8+i] odd = 1 beat / even = 0.5 —
// the same derivation the site runs in site/melody.js.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// ---------- the entry's registrant ----------
const ADDRESS = "0xc1e079bf391a49bfeffba76071843c7e6a680bc6"; // Prelude sheet #101, kou4.ai
const MELODY_NO = 101;
// keccak-256(ADDRESS) = d9c16de12f9e182edb4a9d597f63369d444aa5e53e02cae342a672d5977f85af
// notes/beats below are that hash read by the public recipe.
const NOTES = "E5 G4 A5 C5 E5 G5 A4 D5";
const BEATS = "1 0.5 1 1 1 1 0.5 1";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

console.log(`melody ${ADDRESS} no=${MELODY_NO}: ${NOTES} (${BEATS} beats)`);

const png = readFileSync(join(botDir, "assets", "entry.png"));
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), png);
console.log(`wrote ${join(outDir, "entry.png")} (${png.length} bytes)`);
