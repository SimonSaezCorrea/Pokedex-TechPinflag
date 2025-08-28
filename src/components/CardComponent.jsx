import "../styles/CardStyle.css";

export default function CardComponent({ id, name, sprite }) {
  return (
    <div className="pokemon-card">
      <div className="pokemon-header">
        <h3><b>#{id}</b> {name}</h3>
      </div>

      <div className="pokemon-image">
        {sprite ? (
          <img src={sprite} alt={`Pokémon ${name}`} />
        ) : (
          <p>Imagen no encontrada</p>
        )}
      </div>

      <section className="pokemon-info">
        <p><b>Tipo:</b> Grass / Poison</p>
        <p><b>Altura:</b> 1.0 m</p>
        <p><b>Peso:</b> 13.0 kg</p>
      </section>
    </div>
  );
}
