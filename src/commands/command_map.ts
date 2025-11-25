import { State } from ".././state.js";

export async function commandMap(state: State){
    const pageUrl = state.locationsPages?.next? state.locationsPages.next: "";
    const locations = await state.pokeAPI.fetchLocations(pageUrl);
    locations.results.forEach(element => {
        console.log(element.name)
    });
    state.locationsPages.next = locations.next;
    state.locationsPages.previous = locations.previous;
}

export async function commandMapb(state: State){
    if (!state.locationsPages.previous) {
  console.log("you're in the first page")
  return;
}
    const pageUrl = state.locationsPages.previous ;
    const locations = await state.pokeAPI.fetchLocations(pageUrl);
    locations.results.forEach(element => {
        console.log(element.name)
    });
    state.locationsPages.next = locations.next;
    state.locationsPages.previous = locations.previous;
}