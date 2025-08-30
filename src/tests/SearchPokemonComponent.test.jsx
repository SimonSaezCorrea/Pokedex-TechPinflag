import React from "react";
import { fireEvent, render } from "@testing-library/react";
import { expect, test, vi, describe, beforeEach } from "vitest";
import SearchPokemonComponent from "../components/SearchPokemonComponent";
import * as PokemonService from "../services/Pokemon";

// 🔹 Helper para renderizar componente
const renderSearchPokemon = (props = {}) => {
  return render(
    <SearchPokemonComponent
      pokemonDetails={[]}
      pokemonNames={[]}
      setFilteredPokemon={vi.fn()}
      showFavorites={false}
      setShowFavorites={vi.fn()}
      {...props}
    />
  );
};

// 🔹 Helper para clicks múltiples
const clickTimes = (element, times = 1) => {
  for (let i = 0; i < times; i++) fireEvent.click(element);
};

describe("SearchPokemonComponent", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  // =============================
  // Renderizado inicial
  // =============================
  describe("Renderizado", () => {
    test("muestra botones con showFavorites=false", () => {
      const { container } = renderSearchPokemon({ showFavorites: false });
      expect(container).toHaveTextContent("Buscar");
      expect(container).toHaveTextContent("Reiniciar");
      expect(container).toHaveTextContent("Ver Favoritos");
    });

    test("muestra botones con showFavorites=true", () => {
      const { container } = renderSearchPokemon({ showFavorites: true });
      expect(container).toHaveTextContent("Buscar");
      expect(container).toHaveTextContent("Reiniciar");
      expect(container).toHaveTextContent("Ver Todos");
    });
  });

  // =============================
  // Botones
  // =============================
  describe("Botones", () => {
    test("buscar llama handler 1 vez", () => {
      const handler = vi.fn();
      const { getByText } = renderSearchPokemon({ setFilteredPokemon: handler });
      clickTimes(getByText("Buscar"));
      expect(handler).toHaveBeenCalledTimes(1);
    });

    test("buscar llama handler varias veces", () => {
      const handler = vi.fn();
      const { getByText } = renderSearchPokemon({ setFilteredPokemon: handler });
      clickTimes(getByText("Buscar"), 3);
      expect(handler).toHaveBeenCalledTimes(3);
    });

    test("reiniciar llama handler 1 vez", () => {
      const handler = vi.fn();
      const { getByText } = renderSearchPokemon({ setFilteredPokemon: handler });
      clickTimes(getByText("Reiniciar"));
      expect(handler).toHaveBeenCalledTimes(1);
    });

    test("reiniciar llama handler varias veces", () => {
      const handler = vi.fn();
      const { getByText } = renderSearchPokemon({ setFilteredPokemon: handler });
      clickTimes(getByText("Reiniciar"), 3);
      expect(handler).toHaveBeenCalledTimes(3);
    });

    test("favoritos llama handler 1 vez con showFavorites=false", () => {
      const handler = vi.fn();
      const { getByText } = renderSearchPokemon({ showFavorites: false, setShowFavorites: handler });
      clickTimes(getByText("Ver Favoritos"));
      expect(handler).toHaveBeenCalledTimes(1);
    });

    test("favoritos llama handler varias veces con showFavorites=false", () => {
      const handler = vi.fn();
      const { getByText } = renderSearchPokemon({ showFavorites: false, setShowFavorites: handler });
      clickTimes(getByText("Ver Favoritos"), 3);
      expect(handler).toHaveBeenCalledTimes(3);
    });

    test("favoritos llama handler 1 vez con showFavorites=true", () => {
      const handler = vi.fn();
      const { getByText } = renderSearchPokemon({ showFavorites: true, setShowFavorites: handler });
      clickTimes(getByText("Ver Todos"));
      expect(handler).toHaveBeenCalledTimes(1);
    });

    test("favoritos llama handler varias veces con showFavorites=true", () => {
      const handler = vi.fn();
      const { getByText } = renderSearchPokemon({ showFavorites: true, setShowFavorites: handler });
      clickTimes(getByText("Ver Todos"), 3);
      expect(handler).toHaveBeenCalledTimes(3);
    });
  });

  // =============================
  // Búsqueda y filtrado
  // =============================
  describe("Búsqueda y filtrado", () => {
    test("filtra pokemones por nombre y llama a getPokemonDetails", async () => {
      const setFilteredPokemon = vi.fn();
      const mockPokemonNames = [
        { name: "pikachu", url: "url1" },
        { name: "bulbasaur", url: "url2" },
      ];

      vi.spyOn(PokemonService, "getPokemonDetails").mockImplementation(async (url) => {
        return { name: url === "url1" ? "pikachu" : "bulbasaur" };
      });

      const { getByPlaceholderText, getByText, findByText } = renderSearchPokemon({
        pokemonNames: mockPokemonNames,
        setFilteredPokemon,
      });

      fireEvent.change(getByPlaceholderText("Buscar Pokemon..."), { target: { value: "pika" } });
      fireEvent.click(getByText("Buscar"));

      expect(await findByText("Buscar")).toBeInTheDocument();
      expect(PokemonService.getPokemonDetails).toHaveBeenCalledTimes(1);
      expect(setFilteredPokemon).toHaveBeenCalledWith(expect.arrayContaining([{ name: "pikachu" }]));
    });

    test("retorna lista vacía si no hay coincidencias", () => {
      const setFilteredPokemon = vi.fn();
      const mockPokemonNames = [{ name: "charmander", url: "url1" }];

      const { getByPlaceholderText, getByText } = renderSearchPokemon({
        pokemonNames: mockPokemonNames,
        setFilteredPokemon,
      });

      fireEvent.change(getByPlaceholderText("Buscar Pokemon..."), { target: { value: "pikachu" } });
      fireEvent.click(getByText("Buscar"));

      expect(setFilteredPokemon).toHaveBeenCalledWith([]);
    });
  });

  // =============================
  // Eventos del input
  // =============================
  describe("Eventos del input", () => {
    test("ejecuta búsqueda al presionar Enter", async () => {
      const setFilteredPokemon = vi.fn();
      const mockPokemonNames = [{ name: "eevee", url: "url1" }];

      vi.spyOn(PokemonService, "getPokemonDetails").mockResolvedValue({ name: "eevee" });

      const { getByPlaceholderText, findByText } = renderSearchPokemon({
        pokemonNames: mockPokemonNames,
        setFilteredPokemon,
      });

      const input = getByPlaceholderText("Buscar Pokemon...");
      fireEvent.change(input, { target: { value: "eev" } });
      fireEvent.keyPress(input, { key: "Enter", code: "Enter", charCode: 13 });

      expect(await findByText("Buscar")).toBeInTheDocument();
      expect(setFilteredPokemon).toHaveBeenCalled();
    });

    test("actualiza el searchTerm al escribir en el input", () => {
      const { getByPlaceholderText } = renderSearchPokemon();
      const input = getByPlaceholderText("Buscar Pokemon...");
      fireEvent.change(input, { target: { value: "mewtwo" } });
      expect(input.value).toBe("mewtwo");
    });
  });
});
