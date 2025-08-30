const API_URL = "https://pokeapi.co/api/v2/pokemon";

// Nueva función para obtener la lista completa de nombres y URLs
const getAllPokemonList = async (limit, offset) => {
  try {
    const response = await fetch(`${API_URL}?limit=${limit}&offset=${offset}`);
    if (!response.ok) throw new Error("Error al cargar la lista de Pokémon");
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching all pokemon list:", error);
    return [];
  }
};

// Nueva función para obtener los detalles de un Pokémon individual
const getPokemonDetails = async (url) => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Error al cargar datos de un Pokémon");
    const pokeData = await res.json();

    const res_text = await fetch(pokeData.species.url);
    if (!res_text.ok) throw new Error("Error al cargar datos de la especie");
    const speciesData = await res_text.json();

    // Busca la descripción en español
    const textEspaniol = speciesData.flavor_text_entries.find(
      (entry) => entry.language.name === "es"
    )?.flavor_text;

    return {
      id: pokeData.id,
      name: pokeData.name,
      types: pokeData.types.map((t) => t.type.name),
      description: textEspaniol,
      sprite: pokeData.sprites.front_default,
      weight: pokeData.weight / 10,
      height: pokeData.height / 10,
    };
  } catch (error) {
    console.error(`Error fetching details for ${url}:`, error);
    return null;
  }
};

const getFavoritePokemons = async (favorites) => {
  const favoritePokemons = await Promise.all(favorites.map((id) => getPokemonDetails(`${API_URL}/${id}`)));
  return favoritePokemons.sort((a, b) => a.id - b.id);
};

export { getAllPokemonList, getPokemonDetails, getFavoritePokemons };