import { fireEvent, render } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import CardComponent from "../components/CardComponent";

test("renders content by pokemon no favorite", () => {
  const card = {
    id: 1,
    name: "bulbasaur",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    types: ["grass", "poison"],
    isFavorite: false,
    onToggleFavorite: vi.fn(),
  };

  const component = render(<CardComponent {...card} />);

  expect(component.container).toHaveTextContent(card.id);
  expect(component.container).toHaveTextContent(card.name);
  expect(component.container).toHaveTextContent("Tipo:");
  expect(component.container).toHaveTextContent(card.types[0]);
  expect(component.container).toHaveTextContent(card.types[1]);
  expect(component.container).toHaveTextContent("🤍");
  component.getByAltText(`Pokemon ${card.name}`);
});

test("renders content by pokemon favorite", () => {
  const card = {
    id: 1,
    name: "bulbasaur",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    types: ["grass", "poison"],
    isFavorite: true,
    onToggleFavorite: vi.fn(),
  };

  const component = render(<CardComponent {...card} />);

  expect(component.container).toHaveTextContent(card.id);
  expect(component.container).toHaveTextContent(card.name);
  expect(component.container).toHaveTextContent("Tipo:");
  expect(component.container).toHaveTextContent(card.types[0]);
  expect(component.container).toHaveTextContent(card.types[1]);
  expect(component.container).toHaveTextContent("❤️");
  component.getByAltText(`Pokemon ${card.name}`);
});

test("clicking the button calls event handler once", () => {
  const mockHandler = vi.fn();

  const card = {
    id: 1,
    name: "bulbasaur",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    types: ["grass", "poison"],
    isFavorite: false,
    onToggleFavorite: mockHandler,
  };

  const component = render(<CardComponent {...card} />);

  const button = component.getByText("🤍");
  fireEvent.click(button);

  expect(mockHandler).toHaveBeenCalledTimes(1);
});

test("clicking the button calls event handler three times", () => {
  const mockHandler = vi.fn();

  const card = {
    id: 1,
    name: "bulbasaur",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    types: ["grass", "poison"],
    isFavorite: false,
    onToggleFavorite: mockHandler,
  };

  const component = render(<CardComponent {...card} />);

  const button = component.getByText("🤍");
  for (let i = 0; i < 3; i++) {
    fireEvent.click(button);
  }

  expect(mockHandler).toHaveBeenCalledTimes(3);
});

test("Not Found Img", () => {
  const card = {
    id: 1,
    name: "bulbasaur",
    sprite: "",
    types: ["grass", "poison"],
    isFavorite: false,
    onToggleFavorite: vi.fn(),
  };

  const component = render(<CardComponent {...card} />);
  const noImageText = component.getByText("Imagen no encontrada");

  expect(noImageText).toBeInTheDocument();
});
