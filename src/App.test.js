import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

test("renders shop homepage", async () => {
  render(<App />);

  const heading = await screen.findByText(/Каталог товаров/i);

  expect(heading).toBeInTheDocument();
});
