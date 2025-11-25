import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapb } from "./command_map.js";
import { CLICommand } from "../state.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";



export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help:{
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map:{
        name: "map",
        description: "fetch the next 20 locations",
        callback: commandMap,
    },
    mapb:{
        name: "map",
        description: "fetch the previous 20 locations",
        callback: commandMapb,
    },
    explore:{
      name: "explore",
      description: "find out all the encounters in an area",
      callback: commandExplore
    },
    catch:{
      name: "catch",
      description: "attempt to catch a pokemon",
      callback: commandCatch
    },
    inspect:{
      name: "inspect",
      description: "inspect your caught pokemon",
      callback: commandInspect
    },
    pokedex:{
      name: "pokedex",
      description: "list all caught pokemon",
      callback: commandPokedex
    }
    // can add more commands here
  };
}
