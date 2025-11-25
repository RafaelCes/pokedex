import { State } from "src/state";

export async function commandCatch(state: State, pokemonName: string) {
    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
    console.log(`Throwing a Pokeball at ${pokemon.name}...`);
    const chance = Math.random() * pokemon.base_experience;
    if(chance < 100){
        console.log(`${pokemon.name} was caught!`)
        state.pokedex.set(pokemon.name, pokemon)
        return
    }
    console.log(`${pokemon.name} escaped!`)
    return
}