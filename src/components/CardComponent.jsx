import "../styles/CardComponent.css";
import { getTypeColor } from "../utils/typeColors";

const CardComponent = ({ id, name, sprite, types, isFavorite, onToggleFavorite }) => {
  return (
    <div className="pokemon-card">
      <div className="pokemon-header">
        <div className="pokemon-id-name">
          <b>#{id}</b> {name}
        </div>
        <div className="pokemon-types-section">
          <span className="type-label">Tipo:</span>
          {types.map((type, index) => (
            <span
              key={index}
              className="pokemon-type-badge"
              style={{ backgroundColor: getTypeColor(type) }}
            >
              {type}
            </span>
          ))}
        </div>
      </div>
      <div className="pokemon-image-container">
        {sprite ? (
          <img
            src={sprite}
            alt={`Pokémon ${name}`}
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/96x96/e5e7eb/4b5563?text=No+Img"; }}
          />
        ) : (
          <p>Imagen no encontrada</p>
        )}
        <button
          className={`favorite-button ${isFavorite ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(id);
          }}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  );
};
export default CardComponent;