import { useEffect, useState } from "react";
import { usePokemones } from "../hooks/usePokemones";

import CardComponent from "../components/CardComponent";
import SearchPokemonComponent from "../components/SearchPokemonComponent";
import Modal from "../modal/Modal";
import PokemonInformation from "../components/PokemonInformation";

import "../styles/PokedexPage.css";

const PokedexPage = () => {
  const { pokemonDetails, pokemonNames, loading, loadMorePokemon, hasMore, loadInitialPokemon } = usePokemones();
  const [openModal, setOpenModal] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    const storedFavorites = JSON.parse(localStorage.getItem('pokemonFavorites')) || [];
    return storedFavorites;
  });
  const [showFavorites, setShowFavorites] = useState(false);
  const [filteredPokemon, setFilteredPokemon] = useState([]);

  useEffect(() => {
    localStorage.setItem('pokemonFavorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (showFavorites) {
      setFilteredPokemon(pokemonDetails.filter(p => favorites.includes(p.id)));
    } else {
      setFilteredPokemon(pokemonDetails);
    }
  }, [showFavorites, favorites, pokemonDetails]);

  const handleLoadMore = async () => {
    await loadMorePokemon();
  };

  const handleClickOpenModal = (pokemon) => {
    setSelectedPokemon(pokemon);
    setOpenModal(true);
  };

  const handleToggleFavorite = (pokemonId) => {
    setFavorites(prevFavorites => {
      if (prevFavorites.includes(pokemonId)) {
        return prevFavorites.filter(id => id !== pokemonId);
      } else {
        return [...prevFavorites, pokemonId];
      }
    });
  };

  return (
    <section className="pokedex">
      <h1>Pokédex</h1>

      <SearchPokemonComponent 
        pokemonDetails={pokemonDetails} 
        setFilteredPokemon={setFilteredPokemon} 
        pokemonNames={pokemonNames} 
        loadInitialPokemon={loadInitialPokemon}
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
      />

      {loading && filteredPokemon.length === 0 && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Cargando...</p>
        </div>
      )}

      <div className="pokedex-grid">
        {filteredPokemon.length > 0
          ? filteredPokemon.map((p) => (
              <div key={p.id} onClick={() => handleClickOpenModal(p)}>
                <CardComponent
                  id={p.id}
                  name={p.name}
                  sprite={p.sprite}
                  description={p.description}
                  types={p.types}
                  weight={p.weight}
                  height={p.height}
                  isFavorite={favorites.includes(p.id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              </div>
            ))
          : !loading && (
              <div className="no-results-message">
                <p>No se encontraron Pokémon.</p>
              </div>
            )}
      </div>

      <div className="load-more-container">
        {!loading && hasMore && !showFavorites && (
          <button onClick={handleLoadMore} className="load-more-button">
            Cargar más Pokémon
          </button>
        )}
      </div>
      
      {openModal && (
        <Modal onClose={() => setOpenModal(false)}>
          <PokemonInformation 
            pokemon={selectedPokemon} 
            isFavorite={favorites.includes(selectedPokemon?.id)}
            onToggleFavorite={handleToggleFavorite}
          />
        </Modal>
      )}
    </section>
  );
};

export default PokedexPage;
