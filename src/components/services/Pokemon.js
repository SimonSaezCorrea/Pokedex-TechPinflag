const API_URL = 'https://pokeapi.co/api/v2/pokemon';

export async function getPokemon(limit = 30, offset = 0) {
  const response = await fetch(`${API_URL}?limit=${limit}&offset=${offset}`);
  if (!response.ok) throw new Error('Error al cargar la lista de Pokémon');
  const data = await response.json();

  const detailed = await Promise.all(
    data.results.map(async (p) => {
      const res = await fetch(p.url);
      if (!res.ok) throw new Error('Error al cargar datos de un Pokémon');
      const pokeData = await res.json();
      return {
        id: pokeData.id,
        name: pokeData.name,
        sprite: pokeData.sprites.front_default
      };
    })
  );

  return detailed;
}
