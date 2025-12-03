import { fireEvent, render, screen } from "@testing-library/react"
import { expect } from "vitest";
import EmployeeForm from "./EmployeeForm"

test("Test Employee Form",()=>{
    render(
        <EmployeeForm/>
    );
    expect(screen.getByText("Enter Emp ID")).toBeInTheDocument();
    expect(screen.getByText("Enter Name")).toBeInTheDocument();
    expect(screen.getByText("Enter Salary")).toBeInTheDocument();
  let btn =screen.getByText("Save Employee");
  expect(btn).toBeInTheDocument();
});

test("submits and displays employee data without mock", () => {
    render(<EmployeeForm />);
  
    fireEvent.change(screen.getByLabelText("Enter Emp ID"), {
      target: { value: "101" }
    });
  
    fireEvent.change(screen.getByLabelText("Enter Name"), {
      target: { value: "Karthik" }
    });
  
    fireEvent.change(screen.getByLabelText("Enter Salary"), {
      target: { value: "50000" }
    });
  
    fireEvent.click(screen.getByText("Save Employee"));
  
    expect(screen.getByTestId("result")).toHaveTextContent(
      "101 - Karthik - 50000"
    );
  });
  
  