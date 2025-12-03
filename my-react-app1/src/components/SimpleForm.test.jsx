import { render, screen, fireEvent } from "@testing-library/react";
import SimpleForm from "./SimpleForm";

test("input and submit works correctly", () => {
  render(<SimpleForm />);

  const input = screen.getByPlaceholderText("Enter name");

  fireEvent.change(input, {
    target: { value: "Amanta" }
  });

  expect(input.value).toBe("Amanta");

  const button = screen.getByText("Submit");

  fireEvent.click(button);
});
