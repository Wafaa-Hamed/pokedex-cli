import type { State } from "./state.js";

export async function commandMapBack(state: State) {
  if (!state.prevLocationsURL) {
    console.log("You're on the first page");
    return;
  }

  try {
    const data = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
    data.results.forEach(loc => console.log(loc.name));

    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;
  } catch (err) {
    console.log("Error fetching locations:", err);
  }
}
