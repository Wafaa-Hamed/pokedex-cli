import { commandExit } from "./command_exit.js";
import type { CLICommand } from "./command.js";
import{commandHelp} from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import { commandExplore } from "./commandExplore.js";
import { commandCatch } from "./commandCatch.js"; 
import { commandInspect } from "./commandInspect.js";
import { commandPokedex } from "./command_pokedex.js";
 
export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
 help: {
    name: "help",
    description: "Displays help",
    callback: commandHelp,
  },
  map:
    { name: "map",
    description: "Show next 20 locations",
    callback: commandMap },

   mapb:
   { name: "mapb", 
   description: "Show previous 20 locations",
   callback: commandMapBack },

     explore: {
    name: "explore",
    description: "Explore a location area",
    callback: commandExplore,
  },
  catch: {
 name: "catch", 
description: "Catch a Pokemon",
 callback: commandCatch }, 

 inspect: { name: "inspect",
 description: "Inspect a caught Pokemon", 
callback: commandInspect },
   
 pokedex: {
      name: "pokedex",
      description: "Show all caught Pokemon",
      callback: commandPokedex,
    },
  };
}
