// src/services/PokemonService.js
import api from "../lib/axios.js";

export default {
  async getPokemonList(limit = 150, offset = 0) {
    const { data } = await api.get(`/pokemon?limit=${limit}&offset=${offset}`);
    const pokemones = await Promise.all(
      data.results.map(async (item) => {
        const detail = await api.get(item.url);
        const d = detail.data;
        return {
          id: d.id,
          nombre: d.name,
          sprite: d.sprites.other["official-artwork"].front_default,
          shiny: d.sprites.front_shiny,
          tipos: d.types.map((t) => t.type.name),
          peso: d.weight,
          altura: d.height,
          hp: d.stats.find((s) => s.stat.name === "hp")?.base_stat,
          attack: d.stats.find((s) => s.stat.name === "attack")?.base_stat,
          defense: d.stats.find((s) => s.stat.name === "defense")?.base_stat,
          "special-attack": d.stats.find((s) => s.stat.name === "special-attack")?.base_stat,
          "special-defense": d.stats.find((s) => s.stat.name === "special-defense")?.base_stat,
          speed: d.stats.find((s) => s.stat.name === "speed")?.base_stat,
        };
      })
    );
    return pokemones;
  },

  async getPokemonByIdOrName(searchKey) {
    const { data } = await api.get(`/pokemon/${searchKey}`);
    return {
      id: data.id,
      nombre: data.name,
      sprite: data.sprites.other["official-artwork"].front_default,
      shiny: data.sprites.front_shiny,
      tipos: data.types.map((t) => t.type.name),
      peso: data.weight,
      altura: data.height,
      hp: data.stats.find((s) => s.stat.name === "hp")?.base_stat,
      attack: data.stats.find((s) => s.stat.name === "attack")?.base_stat,
      defense: data.stats.find((s) => s.stat.name === "defense")?.base_stat,
      "special-attack": data.stats.find((s) => s.stat.name === "special-attack")?.base_stat,
      "special-defense": data.stats.find((s) => s.stat.name === "special-defense")?.base_stat,
      speed: data.stats.find((s) => s.stat.name === "speed")?.base_stat,
    };
  },
};
