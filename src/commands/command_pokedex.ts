import { State } from "src/state";

export async function commandPokedex(state: State) {
    if(state.pokedex.size === 0){
        console.log("Your Pokedex is empty. Try catching some Pokemon first!");
        return
    }
    console.log("Your Pokedex:");
    state.pokedex.forEach( pokemon => {
        console.log(`- ${pokemon.name}`);
    });
}