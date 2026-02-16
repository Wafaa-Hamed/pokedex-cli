 import { State } from "./state.js";
import type { LocationArea } from "./pokeapi.js";

export async function commandExplore(
  state: State,
  ...args: string[]
) {
  const areaName = args[0];
  if (!areaName) {
    console.log("Please provide a location area.");
    return;
  }

  console.log(`Exploring ${areaName}...`);
  const data = await state.pokeAPI.fetchLocationArea(areaName);

  console.log("Found Pokemon:");
  for (const encounter of data.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
}
