import { useEffect, useState } from "react"
import { getInfoPokemon } from "../components/services/Pokemon"

export function useInfoPokemon(url) {
  const [pokemonImage, setPokemonImage] = useState()

  useEffect(() => {
    getInfoPokemon(url).then(data => {
      setPokemonImage(data.sprites.front_default)
    })
  }, [])

  return { pokemonImage }
}