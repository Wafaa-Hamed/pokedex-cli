import { State, Pokemon } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  const pokemonName = args[0];
  if (!pokemonName) {
    console.log("Please provide a Pokemon name.");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon: Pokemon = await state.pokeAPI.fetchPokemon(pokemonName);


    const chance = Math.max(0.1, 1 - pokemon.base_experience / 300); // أكبر base_experience = أصعب صيد
    const caught = Math.random() < chance;

    if (caught) {
      console.log(`${pokemon.name} was caught!`);
      state.pokedex[pokemon.name] = pokemon;
    } else {
      console.log(`${pokemon.name} escaped!`);
    }
  } catch (err) {
    console.log(`Failed to find Pokemon "${pokemonName}".`);
  }
}
