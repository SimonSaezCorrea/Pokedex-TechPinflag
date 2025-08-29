import { getTypeColor } from "../utils/typeColors";
import "../styles/PokemonInformation.css";

const PokemonInformation = ({ pokemon, isFavorite, onToggleFavorite }) => {
  if (!pokemon) return null;

  return (
    <div className="pokemon-info-modal">
      <div className="pokemon-info-header">
        <span className="pokemon-info-id"><b>#{pokemon.id}</b></span>
        <h2>{pokemon.name}</h2>
        <button
          className={`favorite-button ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(pokemon.id)}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="pokemon-types-section">
        <span className="type-label">Tipo:</span>
        {pokemon.types.map((type, index) => (
          <span
            key={index}
            className="pokemon-type-badge"
            style={{ backgroundColor: getTypeColor(type) }}
          >
            {type}
          </span>
        ))}
      </div>
      <div className="pokemon-info-image-container">
        <img
          src={pokemon.sprite}
          alt={pokemon.name}
          className="pokemon-info-image"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/96x96/e5e7eb/4b5563?text=No+Img"; }}
        />
      </div>
      <div className="pokemon-info-details">
        <p className="pokemon-info-description"><b>Descripción:</b> {pokemon.description || "Descripción no disponible."}</p>
        <p><b>Peso:</b> {pokemon.weight} kg</p>
        <p><b>Altura:</b> {pokemon.height} m</p>
      </div>
    </div>
  );
};

export default PokemonInformation;