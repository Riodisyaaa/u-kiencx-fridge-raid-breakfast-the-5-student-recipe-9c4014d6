import { mkdirSync, writeFileSync } from "node:fs";

// Writes the recipe to the absolute /output path the harness grades.
const recipe = `The 6AM Pan-Toast Scramble

Ingredients (1 serving):
- 2 eggs
- 2 slices bread
- 40 g mature cheddar, grated
- 80 g frozen peas
- 2 tbsp Greek yogurt
- 1 tsp butter or oil
- Salt, black pepper, pinch of smoked paprika
- Hot sauce (optional)

1. Toast the bread in a dry pan over medium heat; set aside.
2. Melt the butter in the same pan. Add the peas with a splash of water; cook 1 minute until bright green and hot through.
3. Beat the eggs with salt, pepper and paprika; pour into the pan and stir gently until just set.
4. Take off the heat and fold in the cheddar until melted and stringy.
5. Pile the scramble onto the toast; top with yogurt and hot sauce.

~35 g protein per serving. One pan, 10 minutes, washing-up: a plate and a pan.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
