// Donut Duel: The 1 kg High-Protein Recipe
// Entry program (program/v1, Node 22). Writes one complete donut recipe
// for 1 kg of high-protein flour to /output/entry.txt.
// The gate requires UTF-8 text of 1-1000 characters, so the recipe is
// kept tight: exact amounts, timed steps, two toppings, three fail-proof tips.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = `High-Protein Donuts - 1 kg flour, 24 donuts

Dough: 1000 g high-protein flour, 480 ml warm milk (40°C), 11 g instant yeast, 100 g sugar, 2 large eggs, 80 g soft butter, 15 g salt, 2 tsp vanilla.

Mix flour, yeast, sugar, salt; add milk, eggs, vanilla; rest 20 min. Knead 8-10 min until smooth, then knead in butter until glossy. Bulk proof 60-90 min at 27°C until doubled. Roll 1.5 cm, cut 8 cm rings, proof 30-45 min until puffy and slow to spring back. Fry at 175°C, 60-90 s a side, until deep gold; drain on a rack.

Toppings: (1) Vanilla glaze - whisk 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar - toss warm butter-brushed donuts in 100 g caster sugar + 2 tsp cinnamon.

Tips: (1) Hold oil at 175°C: cooler oil soaks in and turns greasy, hotter burns the outside raw inside. (2) Never rush the proof: doubled dough that springs back slowly fries up light and tall. (3) Glaze while warm and store airtight once cool, so the crumb stays soft two days.`;

// The gate's own limits, enforced here before anything is written so a
// bad recipe fails loudly in development instead of silently at grading.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

if (RECIPE.length < MIN_CHARS || RECIPE.length > MAX_CHARS) {
  throw new Error(
    `recipe must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${RECIPE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

// Verify what was actually written: a mismatch here fails loudly in
// development instead of silently at grading.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== RECIPE) {
  throw new Error("entry.txt on disk does not match the recipe text");
}
console.log(`Wrote /output/entry.txt (${RECIPE.length} chars, verified)`);
