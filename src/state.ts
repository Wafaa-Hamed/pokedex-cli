import { getCommands } from "./commands.js";
import { createInterface, type Interface } from "readline";
import { PokeAPI } from "./pokeapi.js";

export type PokemonStat = {
  name: string;
  value: number;
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: PokemonStat[];
  types: string[] ;
}
export type CLICommand = {
  name: string;
  description: string;
  callback: (state :State,  ...args: string[]) => void;
};

export type State={
rl :Interface ;
commands :Record<string, CLICommand>;
pokeAPI: PokeAPI;
nextLocationsURL: string | null;
prevLocationsURL: string | null;
pokedex: Record<string, Pokemon>;
};




export function initState()
{
const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
const pokeAPI= new PokeAPI()

const commands = getCommands();
  return {
    rl,
    commands,
    pokeAPI,
    nextLocationsURL: null,
    prevLocationsURL: null,
 pokedex: {},
  }

}
