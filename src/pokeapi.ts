import { Cache } from "./pokecache.js";
import {  Pokemon } from "./state.js";
export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";  
  private cache: Cache;

  constructor() {
   this.cache = new Cache(60000);
}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area/`;
 
       const cached = this.cache.get<ShallowLocations>(url);
     if (cached) {
    console.log("Using cache!");
    return cached;
  } 
      const res = await fetch(url);
    const data: ShallowLocations = await res.json();
    this.cache.add(url, data)
     return data
  }
  
async fetchLocationArea(name: string): Promise<LocationArea> {
  const url = `${PokeAPI.baseURL}/location-area/${name}`;
  const cached = this.cache.get<LocationArea>(url);
  if (cached) return cached;

  const res = await fetch(url);
  const data: LocationArea = await res.json();
  this.cache.add(url, data);
  return data;

}
  async fetchLocation(locationName: string): Promise<Location> {
    const url =`${PokeAPI.baseURL}/location-area/${locationName}`
    const res= await fetch(url)
    if (!res.ok) throw new Error("Failed to fetch location");
    return res.json();
  }
async fetchPokemon(name: string): Promise<Pokemon> {
  const url = `${PokeAPI.baseURL}/pokemon/${name}`;
  const cached = this.cache.get<Pokemon>(url);
  if (cached) {
    console.log("Using cache!");
    return cached;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Pokemon ${name} not found`);
  const data = await res.json();
  
  const pokemon: Pokemon = {
    name: data.name,
    base_experience: data.base_experience,
    height: data.height,
    weight: data.weight,
    stats: data.stats.map((s: any) => ({
      name: s.stat.name,
      value: s.base_stat
    })),
    types: data.types.map((t: any) => t.type.name)
    };

  this.cache.add(url, pokemon);
  return pokemon;
}};
  export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{ name: string; url: string }>;
  };

  export type Location = {
  id: number;
  name: string;
  region: { name: string; url: string };
  game_indices: Array<any>;
  };

export type LocationArea = {
  id: number;
  name: string;
  region: { name: string; url: string };
  game_indices: Array<any>;
  pokemon_encounters: {
    pokemon: { name: string; url: string };
  }[];
};

