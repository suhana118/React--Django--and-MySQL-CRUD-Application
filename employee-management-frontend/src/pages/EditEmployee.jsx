import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "../api";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    designation: "",
    salary: "",
  });

  useEffect(() => {
    loadEmployee();
  }, []);

  const loadEmployee = async () => {
    try {
      const result = await axios.get(
        `employees/${id}/`
      );

      setEmployee(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const updateEmployee = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `employees/${id}/`,
        employee
      );

      alert("Employee Updated Successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Update Failed");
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
            color: "#0d6efd",
            marginBottom: "25px",
            fontWeight: "bold",
          }}
        >
          Edit Employee
        </h2>

        <form onSubmit={updateEmployee}>
          <input
            type="text"
            name="name"
            className="form-control mb-3"
            value={employee.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            className="form-control mb-3"
            value={employee.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="designation"
            className="form-control mb-3"
            value={employee.designation}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="salary"
            className="form-control mb-4"
            value={employee.salary}
            onChange={handleChange}
            required
          />

          <button className="btn btn-primary w-100">
            Update Employee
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

export default EditEmployee;