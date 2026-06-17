import { useState } from "react";
import { registerUser } from "../services/authService";
import '../pages/Register.css';

function Register() {
  const [formData, setFormData] = useState({
    employeeCode: "",
    name: "",
    email: "",
    password: "",
    role: "AUDITOR"
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response =
        await registerUser(formData);

      setMessage(
        `User Registered Successfully : ${response.name}`
      );

      setFormData({
        employeeCode: "",
        name: "",
        email: "",
        password: "",
        role: "AUDITOR"
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

      <h2>Register User</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="employeeCode"
          placeholder="Employee Code"
          value={formData.employeeCode}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="AUDITOR">
            Auditor
          </option>

          <option value="MANAGER">
            Manager
          </option>

          <option value="ADMIN">
            Admin
          </option>
        </select>

        <button type="submit">
          Register
        </button>

      </form>

      {message && <p>{message}</p>}
      </div>
    </div>
  );
}

export default Register;