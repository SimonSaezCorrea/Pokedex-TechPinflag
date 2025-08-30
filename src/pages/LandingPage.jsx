import { useNavigate } from "react-router-dom";
import "../styles/LandingPage.css";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page-container">
      {/* Sección principal (Hero) */}
      <div className="landing-page-hero">
        <h1 className="hero-title">¡Bienvenido al mundo Pokémon!</h1>
        <p className="hero-subtitle">Explora la enciclopedia completa de todos los Pokémon. Busca, descubre y guarda a tus favoritos.</p>
        <div className="button-group">
          <button className="cta-button" onClick={() => navigate("/pokedex")}>
            START
          </button>
        </div>
      </div>

      {/* Sección de contenido (Cards) */}
      <div className="landing-page-content">
        {/* Card de Descubrir */}
        <div className="content-card">
          <h2 className="content-title">Descubre</h2>
          <p>Encuentra información detallada sobre cada Pokémon, sus tipos, habilidades y más.</p>
        </div>

        {/* Card de Coleccionar */}
        <div className="content-card">
          <h2 className="content-title">Colecciona</h2>
          <p>Usa la función de favoritos para marcar y organizar a tus Pokémon preferidos.</p>
        </div>

        {/* Card de Aprende */}
        <div className="content-card">
          <h2 className="content-title">Aprende</h2>
          <p>Conoce la historia y el lore de tus personajes favoritos del mundo Pokémon.</p>
        </div>
      </div>
    </div>
  );
}
