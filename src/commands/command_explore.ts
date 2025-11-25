import { State } from "src/state";

export async function commandExplore(state: State, areaName: string): Promise<void> {
  const location = await state.pokeAPI.fetchLocation(areaName);
    console.log("Exploring pastoria-city-area...");
    console.log("Found Pokemon:")

  location.pokemon_encounters.forEach( encounter =>{
    console.log(encounter.pokemon.name)
  })
}
