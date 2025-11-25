/* eslint-disable @typescript-eslint/no-unused-vars */
import { State } from ".././state.js";

export async function commandHelp(state: State){
    console.log("Welcome to the Pokedex!\nUsage:\n");
   Object.entries(state.commands).forEach(([_key, value]) => {
  console.log(`${value.name}: ${value.description}`);
    });
    console.log("\n");
}