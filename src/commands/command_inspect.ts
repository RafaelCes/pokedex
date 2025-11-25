import { State } from "src/state";

export async function commandInspect(state: State, pokemonName: string) {
    const pokemon = state.pokedex.get(pokemonName);
    if(!pokemon){
        console.log(`${pokemonName} is not in your Pokedex. Try catching it first!`)
        return
    }
    
    console.log(`name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log("Stats:");
    pokemon.stats.forEach(stat => {
        console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
    });
    console.log("Types:");
    pokemon.types.forEach(type => {
        console.log(`  -${type.type.name}`);
    });
}