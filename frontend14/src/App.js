import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [isLogin, setIsLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const API_URL = "http://localhost:8084/auth";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const res = await axios.post(`${API_URL}/login`, formData);

        if (res.data === "Login Success") {
          setIsLoggedIn(true);
        } else {
          setMessage("Invalid Credentials");
        }

      } else {
        await axios.post(`${API_URL}/register`, formData);
        setMessage("Registration Successful");
      }
    } catch (error) {
      setMessage("Server Error");
    }

    setFormData({ username: "", password: "" });
  };

  // 🔥 DASHBOARD PAGE
  if (isLoggedIn) {
    return (
      <div className="dashboard">
        <div className="card">
          <h1>Welcome, {formData.username || "User"} 👋</h1>
          <p>You have successfully logged in.</p>

          <button className="profile">View Profile</button>
          <button className="logout" onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </div>
      </div>
    );
  }

  // 🔥 LOGIN / REGISTER PAGE
  return (
    <div className="container">
      <div className="card">
        <h1>{isLogin ? "Login Page" : "Register Page"}</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p className="message">{message}</p>

        <p className="toggle" onClick={() => setIsLogin(!isLogin)}>
          {isLogin
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}

export default App;