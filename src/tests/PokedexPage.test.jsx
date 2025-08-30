// PokedexPage.test.jsx
import React from "react";
import { render, fireEvent, screen, waitFor } from "@testing-library/react";
import { expect, vi, beforeEach, afterEach, test } from "vitest";

import { usePokemones } from "../hooks/usePokemones";
import { getFavoritePokemons } from "../services/Pokemon";
import PokedexPage from "../pages/PokedexPage";

vi.mock("../hooks/usePokemones", () => {
  return { usePokemones: vi.fn() };
});
vi.mock("../services/Pokemon", () => {
  return { getFavoritePokemons: vi.fn() };
});
vi.mock("../components/CardComponent", () => {
  return {
    __esModule: true,
    default: (props) =>
      React.createElement(
        "div",
        {},
        React.createElement("span", {}, props.name),
        React.createElement("span", {}, `isFavorite:${props.isFavorite}`),
        React.createElement(
          "button",
          {
            onClick: () =>
              props.onToggleFavorite && props.onToggleFavorite(props.id),
          },
          "ToggleFav"
        )
      ),
  };
});
vi.mock("../components/SearchPokemonComponent", () => {
  return {
    __esModule: true,
    default: (props) =>
      React.createElement(
        "div",
        {},
        React.createElement(
          "button",
          {
            onClick: () => props.setShowFavorites(!props.showFavorites),
          },
          "ToggleFavorites"
        )
      ),
  };
});
vi.mock("../modal/Modal", () => {
  return {
    __esModule: true,
    default: (props) =>
      React.createElement(
        "div",
        { "data-testid": "mock-modal" },
        React.createElement(
          "button",
          { onClick: props.onClose },
          "CloseModal"
        ),
        props.children
      ),
  };
});
vi.mock("../components/PokemonInformation", () => {
  return {
    __esModule: true,
    default: (props) =>
      React.createElement(
        "div",
        {},
        `Info: ${props.pokemon?.name ?? "no-pokemon"}`
      ),
  };
});

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
});

afterEach(() => {
  vi.resetAllMocks();
});

test("usa getFavoritePokemons cuando se activa showFavorites y muestra favoritos", async () => {
  const loadMorePokemon = vi.fn();
  usePokemones.mockReturnValue({
    pokemonDetails: [],
    pokemonNames: [],
    loading: false,
    loadMorePokemon,
    hasMore: false,
    loadInitialPokemon: vi.fn(),
  });
  localStorage.setItem("pokemonFavorites", JSON.stringify([1]));
  getFavoritePokemons.mockResolvedValue([
    { id: 1, name: "bulbasaur", sprite: "s", description: "d" },
  ]);

  render(<PokedexPage />);
  expect(screen.queryByText("bulbasaur")).toBeNull();
  const toggleBtn = screen.getByText("ToggleFavorites");
  fireEvent.click(toggleBtn);

  expect(getFavoritePokemons).toHaveBeenCalledWith([1]);
  const fav = await screen.findByText("bulbasaur");
  expect(fav).toBeTruthy();
});

test("botón 'Cargar más Pokémon' llama a loadMorePokemon cuando hasMore true", async () => {
  const loadMorePokemon = vi.fn().mockResolvedValue(undefined);

  usePokemones.mockReturnValue({
    pokemonDetails: [
      {
        id: 2,
        name: "charmander",
        sprite: "s",
        description: "d",
        types: [],
        weight: 1,
        height: 1,
      },
    ],
    pokemonNames: [],
    loading: false,
    loadMorePokemon,
    hasMore: true,
    loadInitialPokemon: vi.fn(),
  });

  render(<PokedexPage />);

  const loadMoreBtn = await screen.findByText("Cargar más Pokémon");
  expect(loadMoreBtn).toBeTruthy();

  fireEvent.click(loadMoreBtn);
  await waitFor(() => {
    expect(loadMorePokemon).toHaveBeenCalledTimes(1);
  });
});

test("clic en card abre modal y cerrar modal hace desaparecer contenido", async () => {
  usePokemones.mockReturnValue({
    pokemonDetails: [
      {
        id: 3,
        name: "openme",
        sprite: "s",
        description: "d",
        types: [],
        weight: 1,
        height: 1,
      },
    ],
    pokemonNames: [],
    loading: false,
    loadMorePokemon: vi.fn(),
    hasMore: false,
    loadInitialPokemon: vi.fn(),
  });

  render(<PokedexPage />);

  const nameEl = await screen.findByText("openme");
  expect(nameEl).toBeTruthy();

  fireEvent.click(nameEl);

  const info = await screen.findByText("Info: openme");
  expect(info).toBeTruthy();

  const closeBtn = screen.getByText("CloseModal");
  fireEvent.click(closeBtn);

  await waitFor(() => {
    expect(screen.queryByText("Info: openme")).toBeNull();
  });
});

test("toggle favorite desde la Card actualiza favorites y persiste en localStorage", async () => {
  usePokemones.mockReturnValue({
    pokemonDetails: [
      {
        id: 4,
        name: "favpoke",
        sprite: "s",
        description: "d",
        types: [],
        weight: 1,
        height: 1,
      },
    ],
    pokemonNames: [],
    loading: false,
    loadMorePokemon: vi.fn(),
    hasMore: false,
    loadInitialPokemon: vi.fn(),
  });

  render(<PokedexPage />);

  const isFavSpan = await screen.findByText("isFavorite:false");
  expect(isFavSpan).toBeTruthy();

  const toggleFavBtn = screen.getByText("ToggleFav");
  fireEvent.click(toggleFavBtn);

  await waitFor(() => {
    const stored = JSON.parse(localStorage.getItem("pokemonFavorites") || "[]");
    expect(stored).toContain(4);
  });

  await waitFor(() => {
    expect(screen.getByText("isFavorite:true")).toBeTruthy();
  });

  fireEvent.click(toggleFavBtn);
  await waitFor(() => {
    const stored2 = JSON.parse(localStorage.getItem("pokemonFavorites") || "[]");
    expect(stored2).not.toContain(4);
  });
  await waitFor(() => {
    expect(screen.getByText("isFavorite:false")).toBeTruthy();
  });
});

test("loading spinner is shown while loading", async () => {
  usePokemones.mockReturnValue({
    pokemonDetails: [],
    pokemonNames: [],
    loading: true,
    loadMorePokemon: vi.fn(),
    hasMore: false,
    loadInitialPokemon: vi.fn(),
  });

  render(<PokedexPage />);

  const spinner = await screen.findByText("Cargando...");
  expect(spinner).toBeTruthy();
});