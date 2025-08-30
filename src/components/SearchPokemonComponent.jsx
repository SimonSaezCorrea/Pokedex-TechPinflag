import { useState} from "react";
import { getPokemonDetails } from "../services/Pokemon";


const SearchPokemonComponent = ({ 
  pokemonDetails, 
  setFilteredPokemon, 
  pokemonNames, 
  showFavorites,
  setShowFavorites 
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = async () => {
    if (searchTerm === "") {
      setFilteredPokemon(pokemonDetails);
      return;
    }
    
    const filteredList = pokemonNames.filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filteredList.length === 0) {
      setFilteredPokemon([]);
      return;
    }

    const initialFilteredPokemon = await Promise.all(
      filteredList.slice(0, 30).map((p) => getPokemonDetails(p.url))
    );
    setFilteredPokemon(initialFilteredPokemon.filter(p => p !== null));
  };
  
  const handleReset = () => {
    setSearchTerm("");
    setShowFavorites(false);
    setFilteredPokemon(pokemonDetails);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleToggleFavorites = () => {
    setShowFavorites(!showFavorites);
  };

  return (
    <div className="search-bar-container">
      <input
        type="text"
        placeholder="Buscar Pokemon..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyPress={handleKeyPress}
        className="search-input"
      />
      <button onClick={handleSearch} className="search-button">
        Buscar
      </button>
      <button onClick={handleReset} className="clear-button">
        Reiniciar
      </button>
      <button onClick={handleToggleFavorites} className={`favorite-filter-button ${showFavorites ? 'active' : ''}`}>
        {showFavorites ? 'Ver Todos' : 'Ver Favoritos'}
      </button>
    </div>
  );
};

export default SearchPokemonComponent;