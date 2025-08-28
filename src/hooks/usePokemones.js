import { useEffect, useState } from "react";
import { getPokemon } from "../components/services/Pokemon";

export function usePokemones() {
  const [pokemon, setPokemon] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = async () => {
    setLoading(true);
    const newPokemon = await getPokemon(30, offset);
    setPokemon((prev) => [...prev, ...newPokemon.filter((p) => !prev.some((prevP) => prevP.id === p.id))]);

    setOffset((prev) => prev + 30);
    setHasMore(newPokemon.length > 0);
    setLoading(false);
  };

  useEffect(() => {
    loadMore(); // carga inicial
  }, []);

  return { pokemon, loading, hasMore, loadMore };
}
