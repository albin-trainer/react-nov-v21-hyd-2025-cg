import { useState } from "react";

function EmployeeForm() {
  const [employee, setEmployee] = useState({
    empId: "",
    name: "",
    salary: ""
  });
  let [submitted,setSubmitted]=useState(false);

  const empIdHandler = (e) => {
    setEmployee({ ...employee, empId: e.target.value });
  };

  const nameHandler = (e) => {
    setEmployee({ ...employee, name: e.target.value });
  };

  const salaryHandler = (e) => {
    setEmployee({ ...employee, salary: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(employee);
    setSubmitted(true);
    alert("Employee Data Submitted!");
  };

  return (
    <div style={{ width: "300px", margin: "40px auto" }}>
      <h3>Add Employee</h3>

      <form onSubmit={handleSubmit}>
        <div>
          <label for="empid">Enter Emp ID</label>

          <input
            type="text" id="empid"
            value={employee.empId}
            onChange={empIdHandler}
          />
        </div>

        <div>
          <label for="empname">Enter Name</label>
          <input
            type="text"
            value={employee.name} id="empname"
            onChange={nameHandler}
          />
        </div>

        <div>
          <label for="salary">Enter Salary</label>
          <input
            type="number" id="salary"
            value={employee.salary}
            onChange={salaryHandler}
          />
        </div>

        <button type="submit">Save Employee</button>
      </form>
      {/* conditional rendering.... */}
      {submitted && (
  <p data-testid="result">
    {employee.empId} - {employee.name} - {employee.salary}
  </p>
)}
    </div>
  );
}

export default EmployeeForm;
