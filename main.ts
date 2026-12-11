// Sauvage at Home: One DIY Recipe — an original inspired-by home formula
// built from the public notes (Calabrian bergamot; Sichuan pepper, lavender,
// star anise; ambroxan, vanilla). Writes the recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "SAUVAGE AT HOME (inspired-by, 10 ml spray, ~15% oils)",
  "Need: perfumer's alcohol (190-proof ethanol); ambroxan, 10% dilution; oils: Calabrian bergamot FCF, lavender, Sichuan pepper, star anise; vanilla oleoresin; 10 ml amber spray, pipettes.",
  "Blend in drops (~20 = 1 ml), base first: ambroxan 10% 30, vanilla 4. Heart: lavender 14, Sichuan pepper 6, star anise 2 (potent — no more). Bergamot 24 last, the volatile top. Swirl, cap, rest 24 h.",
  "Dilute: top up with alcohol to 10 ml (~8.5 ml), shake gently. Macerate 3–4 weeks dark/cool, shaking daily week one; opens sharp-citrus, settles peppery-woody as ambroxan blooms. Rest 48 h before wearing; if it fades fast, add 5 drops ambroxan, macerate 1 more week.",
  "Safety: patch-test inner elbow, wait 24 h. FCF bergamot lacks sun-sensitising furanocoumarins; still keep sprayed skin from strong sun 12 h. Alcohol is flammable: no flames, ventilate, keep from eyes/children. Store upright, dark, 15–20°C, use within 12 months. Two sprays max.",
].join("\n");

// Gate: 1–1000 chars of non-blank UTF-8. Refuse to write a failing text.
// Also guard the brief's required beats so an edit can't silently drop one.
for (const beat of ["ambroxan", "bergamot", "Macerate", "patch-test"]) {
  if (!recipe.toLowerCase().includes(beat.toLowerCase())) {
    throw new Error(`recipe is missing required beat: ${beat}`);
  }
}
if (recipe.length < 1 || recipe.length > 1000 || recipe.trim().length === 0) {
  throw new Error(`recipe is ${recipe.length} chars; the gate needs 1–1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe);
console.log(`(${recipe.length} chars)`);
