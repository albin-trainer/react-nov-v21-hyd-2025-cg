import { render, screen, fireEvent } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import CustomerForm from "./CustomerForm";

describe("CustomerForm Validation Testing", () => {

  // TEST 1: EMPTY FORM SUBMIT → SHOW ALL ERRORS
  test("shows required field errors when submitted empty", () => {
    render(
      <MemoryRouter>
        <CustomerForm />
      </MemoryRouter>
    );

    const button = screen.getByText("Save Customer");
    fireEvent.click(button);

    expect(screen.getByText("ID is required")).toBeInTheDocument();
    expect(screen.getByText("Name is required")).toBeInTheDocument();
    expect(screen.getByText("Gender is required")).toBeInTheDocument();
    expect(screen.getByText("Age is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Door No is required")).toBeInTheDocument();
    expect(screen.getByText("Place Name is required")).toBeInTheDocument();
    expect(screen.getByText("Pincode is required")).toBeInTheDocument();
  });

  //  TEST 2: INVALID EMAIL ERROR
  test("shows invalid email error", () => {
    render(
      <MemoryRouter>
        <CustomerForm />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "wrongemail" }
    });

    fireEvent.click(screen.getByText("Save Customer"));

    expect(screen.getByText("Invalid email format")).toBeInTheDocument();
  });

  // TEST 3: INVALID PINCODE ERROR
  test("shows pincode length validation error", () => {
    render(
      <MemoryRouter>
        <CustomerForm />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("Pincode"), {
      target: { value: "123" }
    });

    fireEvent.click(screen.getByText("Save Customer"));

    expect(
      screen.getByText("Pincode must be 6 digits")
    ).toBeInTheDocument();
  });

  // TEST 4: VALID FORM → NO ERRORS SHOULD BE SHOWN
  test("does not show errors when all values are valid", () => {
    render(
      <MemoryRouter>
        <CustomerForm />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText("ID"), {
      target: { value: "1" }
    });

    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: "Amanta" }
    });

    fireEvent.change(screen.getByLabelText("Gender"), {
      target: { value: "female" }
    });

    fireEvent.change(screen.getByLabelText("Age"), {
      target: { value: "22" }
    });

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "amanta@gmail.com" }
    });

    fireEvent.change(screen.getByLabelText("Door No"), {
      target: { value: "A101" }
    });

    fireEvent.change(screen.getByLabelText("Place Name"), {
      target: { value: "Bangalore" }
    });

    fireEvent.change(screen.getByLabelText("Pincode"), {
      target: { value: "560001" }
    });

    fireEvent.click(screen.getByText("Save Customer"));

    //  ERROR MESSAGES SHOULD NOT BE PRESENT
    expect(screen.queryByText("ID is required")).toBeNull();
    expect(screen.queryByText("Invalid email format")).toBeNull();
    expect(screen.queryByText("Pincode must be 6 digits")).toBeNull();
  });

});
