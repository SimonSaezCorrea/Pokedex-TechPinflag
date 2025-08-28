import { useRef, useEffect } from "react";
import CardComponent from "../components/CardComponent";
import "../styles/PokeGridStyle.css";
import { usePokemones } from "../hooks/usePokemones";

export default function PokeGridPage() {
  const { pokemon, loading, hasMore, loadMore } = usePokemones();
  const loaderRef = useRef(null);

  useEffect(() => {
    if (loading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMore();
        }
      },
      { threshold: 1 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [loading, hasMore]);

  return (
    <>
      <h1>PokeGrid</h1>

      <div className="pokedex-grid">
        {pokemon.map((p) => (
          <CardComponent key={p.id} id={p.id} name={p.name} sprite={p.sprite} />
        ))}
      </div>

      {loading && <p>Cargando...</p>}
      <div ref={loaderRef} style={{ height: "20px" }} />
    </>
  );
}
