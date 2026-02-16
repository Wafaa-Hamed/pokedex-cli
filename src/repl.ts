 import * as readline from "readline";
import { REPLInterfaceOptions } from "./types.js";
import { getCommands } from "./commands.js";
import { State } from "./state.js";


export function cleanInput(input: string): string[] {
    const cleaned = input.trim().toLowerCase();
  return cleaned.split(/\s+/);
}

export function startREPL(state: State) {
  const rl = state.rl;

  rl.setPrompt("Pokedex > ");
  rl.prompt();

  rl.on("line", async (input: string) => {
    const words = cleanInput(input);
    if (words.length === 0 || words[0] === "") {
      rl.prompt();
      return;
    }

    const commandName = words[0];
    const args: string[] = words.slice(1); // مهم جدًا

    const command = state.commands[commandName];
    if (command) {
      try {
        await command.callback(state, ...args); // الآن TypeScript لا يعطي error
      } catch (err) {
        console.log("Error running command:", err);
      }
    } else {
      console.log("Unknown command");
    }

    rl.prompt();
  });
}
