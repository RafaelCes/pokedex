import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands/commands.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type State = {
    commands: Record<string, CLICommand>,
    readline: Interface,
    pokeAPI: PokeAPI,
    pokedex: Map<string, Pokemon>,
    locationsPages: {
        next: string | null;
        previous: string | null;
    }
}

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};


export function initState(cacheInterval: number) {
    const readline = createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: "Pokedex: "
    });
    const commands = getCommands();
    const pokeAPI = new PokeAPI(cacheInterval);
    return {
        commands,
        readline,
        pokeAPI,
        pokedex: new Map<string, Pokemon>(),
        locationsPages: {
            next: null,
            previous: null,
        },
    };
}