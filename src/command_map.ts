import type { State } from "./state.js";

export async function commandMap(state: State) {
  try {
    const data = await state.pokeAPI.fetchLocations(state.nextLocationsURL ?? undefined);
    data.results.forEach(loc => console.log(loc.name));
    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;
  } catch (err) {
    console.log("Error fetching locations:", err);
  }
}
