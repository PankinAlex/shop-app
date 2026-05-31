import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

// ─── Тест 1: Главная страница ───────────────────────────────────────────────
test("отображается заголовок каталога", async () => {
  render(<App />);
  const heading = await screen.findByText(/Каталог товаров/i);
  expect(heading).toBeInTheDocument();
});

// ─── Тест 2: Карточки товаров ───────────────────────────────────────────────
test("отображаются карточки товаров", async () => {
  render(<App />);
  const cards = await screen.findAllByRole("button");
  expect(cards.length).toBeGreaterThan(0);
});

// ─── Тест 3: Кнопка "В корзину" ────────────────────────────────────────────
test("на странице есть кнопки В корзину", async () => {
  render(<App />);
  const buttons = await screen.findAllByText(/В корзину/i);
  expect(buttons.length).toBeGreaterThan(0);
});

// ─── Тест 4: Кнопка "В избранное" ──────────────────────────────────────────
test("на странице есть кнопки В избранное", async () => {
  render(<App />);
  const buttons = await screen.findAllByText(/В избранное/i);
  expect(buttons.length).toBeGreaterThan(0);
});

// ─── Тест 5: Добавление в корзину ──────────────────────────────────────────
test("клик по В корзину не вызывает ошибок", async () => {
  render(<App />);
  const buttons = await screen.findAllByText(/В корзину/i);
  fireEvent.click(buttons[0]);
  expect(buttons[0]).toBeInTheDocument();
});

// ─── Тест 6: Добавление в избранное ────────────────────────────────────────
test("клик по В избранное меняет кнопку на В избранном", async () => {
  render(<App />);
  const buttons = await screen.findAllByText(/В избранное/i);
  fireEvent.click(buttons[0]);
  await waitFor(() => {
    expect(screen.getAllByText(/В избранном/i).length).toBeGreaterThan(0);
  });
});
