// One Pack, One Seriously Upgraded Bowl
//
// Entry for the make.fun bounty of the same name. The program writes one
// complete recipe — a miso-butter upgrade of a single pack of chicken
// instant noodles — to /output/entry.txt, where the contest's sealed gate
// checks it is UTF-8 text of 1 to 1000 characters, not only whitespace.
//
// The recipe was picked from the five candidates scored in the parent
// folder's CANDIDATES.md: it layers miso and peanut-butter depth, garlic
// and ginger bloomed in butter, chili-crisp heat, lime acid and sesame
// crunch, with exact amounts for every element, timed steps with heat
// levels, two variations and three anti-soggy tips.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const HEADER = "MISO-BUTTER BOWL — 1 pack chicken instant noodles";

const INGREDIENTS =
  "Boost: 1 Tbsp miso, 1 tsp peanut butter, 1 tsp soy, 1/2 tsp sugar, pack seasoning, 500ml water. " +
  "Protein: 100g sliced chicken thigh. Veg: 80g bok choy, 50g sweetcorn. Egg: 1. " +
  "Toppings: 1 tsp chili crisp, 1 spring onion, 1 tsp sesame, 1/2 lime.";

const STEPS = [
  "1) Boil egg on high 6.5 min; ice bath 2 min; peel, halve.",
  "2) Medium heat: fry chicken in 1 tsp oil 4 min till golden; set aside.",
  "3) Low-medium: bloom 2 grated garlic cloves + 1 tsp ginger in 1 Tbsp butter 1 min.",
  "4) Add water + all boost items; simmer on medium 2 min; noodles in 3 min; bok choy + corn last 1 min.",
  "5) Serve: noodles, broth, chicken, egg, topped with chili crisp, onion, sesame, lime.",
];

const VARIATIONS =
  "Variations: A) 120g tofu + 1 tsp gochujang for chicken. " +
  "B) Swap 200ml water for coconut milk + 1 tsp fish sauce.";

const TIPS =
  "Tips: 1) Cook noodles 30 sec short; they finish in broth, never soggy. " +
  "2) Lime + chili crisp at the table keep acid bright. " +
  "3) Miso in off the boil so its depth stays alive.";

function buildRecipe(): string {
  return [HEADER, INGREDIENTS, ...STEPS, VARIATIONS, TIPS].join("\n");
}

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, buildRecipe() + "\n", "utf8");
}

main();
