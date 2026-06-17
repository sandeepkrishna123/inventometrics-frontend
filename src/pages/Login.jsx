import { loginUser } from "../services/authService";
import { useState } from "react";
import '../pages/Login.css';
import { useNavigate } from "react-router-dom";
function Login(){
  const navigate = useNavigate();
const[formData,setFormData]=useState({
    email:"",
    password:""
});
const[message,setMessage]=useState("");
const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response =
        await loginUser(formData);

      localStorage.setItem(
        "token",
        response.token
      );
      localStorage.setItem(
        "role",
        response.role
    );
    
    if (response.role === "ADMIN") {
    
        navigate("/admin-dashboard");
    
    }
    else if (
        response.role === "AUDITOR"
    ) {
    
        navigate("/auditor-dashboard");
    
    }
    else if (
        response.role === "MANAGER"
    ) {
    
        navigate("/manager-dashboard");
    
    }
      console.log(response);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
      <form
        className="login-form"
        onSubmit={handleSubmit}
      >
        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit">
          Login
        </button>

        <p>{message}</p>
      </form>
      </div>
    </div>
  );
}
export default Login;