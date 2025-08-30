import { fireEvent, render } from '@testing-library/react'
import { expect, test, vi } from "vitest";
import PokemonInformation from "../components/PokemonInformation";

test('renders content by pokemon no favorite', () => {
  const pokemon = {
    id: 1,
    name: "bulbasaur",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    types: ["grass", "poison"],
    height: 0.7,
    weight: 6.9,
    description: "Una rara semilla le fue plantada en el lomo al nacer.\nLa planta brota y crece con este Pokémon.",
  }

  const component = render(<PokemonInformation pokemon={pokemon} isFavorite={false} onToggleFavorite={vi.fn()} />);

  expect(component.container).toHaveTextContent(pokemon.id);
  expect(component.container).toHaveTextContent(pokemon.name);
  expect(component.container).toHaveTextContent("Tipo:");
  expect(component.container).toHaveTextContent(pokemon.types[0]);
  expect(component.container).toHaveTextContent(pokemon.types[1]);
  expect(component.container).toHaveTextContent("🤍");
  expect(component.container).toHaveTextContent("Descripción:");
  expect(component.container).toHaveTextContent("Una rara semilla le fue plantada en el lomo al nacer. La planta brota y crece con este Pokémon.");
  expect(component.container).toHaveTextContent("Peso:");
  expect(component.container).toHaveTextContent(pokemon.weight);
  expect(component.container).toHaveTextContent("Altura:");
  expect(component.container).toHaveTextContent(pokemon.height);
  component.getByAltText(`Pokemon ${pokemon.name}`);

});

test('renders content by pokemon favorite', () => {
  const pokemon = {
    id: 1,
    name: "bulbasaur",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    types: ["grass", "poison"],
    height: 0.7,
    weight: 6.9,
    description: "Una rara semilla le fue plantada en el lomo al nacer.\nLa planta brota y crece con este Pokémon.",
  }

  const component = render(<PokemonInformation pokemon={pokemon} isFavorite={true} onToggleFavorite={vi.fn()} />);

  expect(component.container).toHaveTextContent(pokemon.id);
  expect(component.container).toHaveTextContent(pokemon.name);
  expect(component.container).toHaveTextContent("Tipo:");
  expect(component.container).toHaveTextContent(pokemon.types[0]);
  expect(component.container).toHaveTextContent(pokemon.types[1]);
  expect(component.container).toHaveTextContent("❤️");
  expect(component.container).toHaveTextContent("Descripción:");
  expect(component.container).toHaveTextContent("Una rara semilla le fue plantada en el lomo al nacer. La planta brota y crece con este Pokémon.");
  expect(component.container).toHaveTextContent("Peso:");
  expect(component.container).toHaveTextContent(pokemon.weight);
  expect(component.container).toHaveTextContent("Altura:");
  expect(component.container).toHaveTextContent(pokemon.height);
  component.getByAltText(`Pokemon ${pokemon.name}`);
});

test('clicking the button calls event handler once', () => {

  const mockHandler = vi.fn();

  const pokemon = {
    id: 1,
    name: "bulbasaur",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    types: ["grass", "poison"],
    height: 0.7,
    weight: 6.9,
    description: "Una rara semilla le fue plantada en el lomo al nacer.\nLa planta brota y crece con este Pokémon.",
  }

  const component = render(<PokemonInformation pokemon={pokemon} isFavorite={false} onToggleFavorite={mockHandler} />);

  const button = component.getByText('🤍');
  fireEvent.click(button);

  expect(mockHandler).toHaveBeenCalledTimes(1);
});

test('clicking the button calls event handler three times', () => {

  const mockHandler = vi.fn();

  const pokemon = {
    id: 1,
    name: "bulbasaur",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    types: ["grass", "poison"],
    height: 0.7,
    weight: 6.9,
    description: "Una rara semilla le fue plantada en el lomo al nacer.\nLa planta brota y crece con este Pokémon.",
  }

  const component = render(<PokemonInformation pokemon={pokemon} isFavorite={false} onToggleFavorite={mockHandler} />);

  const button = component.getByText('🤍');
  for (let i = 0; i < 3; i++) {
    fireEvent.click(button);
  }

  expect(mockHandler).toHaveBeenCalledTimes(3);
});

test('render pokemon not description', () => {
  const pokemon = {
    id: 1,
    name: "bulbasaur",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    types: ["grass", "poison"],
    height: 0.7,
    weight: 6.9,
    description: "",
  }

  const component = render(<PokemonInformation pokemon={pokemon} isFavorite={false} onToggleFavorite={vi.fn()} />);

  expect(component.container).toHaveTextContent("Descripción:");
  expect(component.container).toHaveTextContent("Descripción no disponible.");
});

test('render without pokemon', () => {
  const component = render(<PokemonInformation pokemon={null} isFavorite={false} onToggleFavorite={vi.fn()} />);
  expect(component.container).toBeEmptyDOMElement();
});