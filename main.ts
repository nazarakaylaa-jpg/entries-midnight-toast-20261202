// The Midnight Toast Recipe Contest — entry program (Node 22).
// Writes one toast recipe (1 slice + 4 pantry ingredients) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `Midnight Hot-Honey Butter Toast
Toast 1 thick slice of white bread until deep golden, the edges curling and crackling. Spread 1 tbsp softened salted butter edge to edge so it melts into every crumb. Drizzle 1 tbsp honey in slow ribbons, then shower with 1/2 tsp chilli flakes and a pinch of flaky sea salt. The honey pools glossy, the chilli blooms warm, the salt snaps against the sweet. Cut diagonally and eat at once, while the crust still crackles — 3 minutes, no pan, your kitchen smelling like a bakery at midnight.`;

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, recipe, "utf8");
console.log(`Wrote ${[...recipe].length} characters to ${outPath}`);
