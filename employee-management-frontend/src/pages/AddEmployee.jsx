import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "../api";

function AddEmployee() {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    designation: "",
    salary: "",
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Employee Data:", employee);
      await axios.post("employees/", employee);

      alert("Employee Added Successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Failed to Add Employee");
    }
  };

  return (
    <div
      className="container mt-5"
      style={{ maxWidth: "650px" }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#198754",
            marginBottom: "25px",
            fontWeight: "bold",
          }}
        >
          Add Employee
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Employee Name"
            className="form-control mb-3"
            value={employee.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="form-control mb-3"
            value={employee.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="designation"
            placeholder="Designation"
            className="form-control mb-3"
            value={employee.designation}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="salary"
            placeholder="Salary"
            className="form-control mb-4"
            value={employee.salary}
            onChange={handleChange}
            required
          />

          <button className="btn btn-success w-100">
            Save Employee
          </button>

          <Link
            to="/"
            className="btn btn-secondary w-100 mt-2"
          >
            Back
          </Link>
        </form>
      </div>
    </div>
  );
}

export default AddEmployee;