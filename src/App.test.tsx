import { screen, waitFor } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { render } from "./test-utils";

describe("Магазин продуктов", () => {
  it('Должен отображаться заголовок "Catalog" ', () => {
    render(<App />);
    expect(screen.getByText(/Catalog/i)).toBeInTheDocument();
  });
  it("Показывает сообщение, если корзина пуста", async () => {
    const user = userEvent.setup();
    render(<App />);
    const clickButton = screen.getByRole("button", { name: /cart/i });
    await user.click(clickButton);
    const emptyMessage = await screen.findByText(/You cart is empty!/i);
    expect(emptyMessage).toBeInTheDocument();
  });
  it("В корзину должен попадать тот товар, на который нажали", async () => {
    const user = userEvent.setup();
    render(<App />);
    const clickButtomOnCucumber = await screen.findByRole("button", {
      name: /Cucumber/i,
    });
    await user.click(clickButtomOnCucumber);
    await user.click(clickButtomOnCucumber);
    const clickButton = screen.getByRole("button", { name: /cart/i });
    await user.click(clickButton);
    const cucumberMessage = await screen.findByText("$ 96");
    expect(cucumberMessage).toBeInTheDocument();
  });
  it("Модалка должна закрываться при повторном нажатии на кнопку её открытия", async () => {
    const user = userEvent.setup();
    render(<App />);
    const clickButton = screen.getByRole("button", { name: /cart/i });
    await user.click(clickButton);
    expect(await screen.findByText(/You cart is empty!/i)).toBeInTheDocument();
    await user.click(clickButton);
    await waitFor(() => {
      expect(screen.queryByText(/You cart is empty!/i)).not.toBeInTheDocument();
    });
  });
});
