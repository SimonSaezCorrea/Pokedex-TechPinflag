import { useEffect, useState } from "react";
import { getAllPokemonList, getPokemonDetails } from "../services/Pokemon";

const API_URL = "https://pokeapi.co/api/v2/pokemon";
const LIMIT = 30;

export function usePokemones() {
  const [pokemonDetails, setPokemonDetails] = useState([]);
  const [pokemonNames, setPokemonNames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const loadInitialPokemon = async () => {
    setLoading(true);
    try {
      const countResponse = await fetch(`${API_URL}?limit=1`);
      const countData = await countResponse.json();
      setTotalCount(countData.count);

      const initialPokemonList = await getAllPokemonList(LIMIT, 0);
      const detailedPokemon = await Promise.all(
        initialPokemonList.map((p) => getPokemonDetails(p.url))
      );

      setPokemonDetails(detailedPokemon);
      setOffset(LIMIT);
    } catch (error) {
      console.error("Error during initial fetch:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadInitialPokemon();
  }, []);

  useEffect(() => {
    const fetchAllNames = async () => {
      setLoading(true);
      try {
        const initialPokemonList = await getAllPokemonList(totalCount, 0);
        setPokemonNames(initialPokemonList);
      } catch (error) {
        console.error("Error during initial fetch:", error);
      }
      setLoading(false);
    };
    
    if (totalCount > 0) {
      fetchAllNames();
    }
  }, [totalCount]);

  const loadMorePokemon = async () => {
    if (loading || pokemonDetails.length >= totalCount) return;
    setLoading(true);
    
    const nextOffset = offset;
    const nextPokemonList = await getAllPokemonList(LIMIT, nextOffset);

    const detailedPokemon = await Promise.all(
      nextPokemonList.map((p) => getPokemonDetails(p.url))
    );
    setPokemonDetails((prev) => [...prev, ...detailedPokemon.filter(p => p !== null)]);
    setOffset((prevOffset) => prevOffset + LIMIT);
    setLoading(false);
  };

  return {
    pokemonDetails,
    pokemonNames,
    loading,
    loadMorePokemon,
    hasMore: offset < totalCount,
    loadInitialPokemon
  };
}