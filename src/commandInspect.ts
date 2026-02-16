import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
  const pokemonName = args[0];

  if (!pokemonName) {
    console.log("Please provide a Pokemon name.");
    return;
  }

  const pokemon = state.pokedex[pokemonName];

  if (!pokemon) {
    console.log("You have not caught that Pokemon.");
    return;
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);

  console.log("Stats:");
  for (const stat of pokemon.stats) {
    console.log(`  -${stat.name}: ${stat.value}`);
  }

  console.log("Types:");
  for (const type of pokemon.types) {
    console.log(`  - ${type}`);
  }
}
