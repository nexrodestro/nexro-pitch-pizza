// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// Writes a single short pitch to /output/entry.txt.
// The pitch sells the kilo by its crust: chicken mince, egg and cottage
// cheese pressed flat, passata, mozzarella and basil — and proves the
// protein with a gram breakdown that adds up to 160g, 40g a slice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch =
  "One kilo of pizza, 160g of protein — and the crust is doing the heavy lifting. " +
  "Mix 500g seasoned chicken mince with an egg and 100g cottage cheese, press it flat on a tray, " +
  "spread passata, blanket it with 150g mozzarella and torn basil, and bake 15 minutes at 220°C. " +
  "That is 110g from the chicken, 33g from the mozzarella, 17g from the egg and cottage cheese: 40g a slice. " +
  "It eats like chicken parmigiana, not diet food — no powder, no compromise.";

// Gate: the sealed scorer accepts 1–600 UTF-8 chars, not whitespace-only.
// Refuse to write anything outside it rather than ship an invalid entry.
if (pitch.length < 1 || pitch.length > 600 || pitch.trim().length === 0) {
  throw new Error(`pitch outside gate: ${pitch.length} chars`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
