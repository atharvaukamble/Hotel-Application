import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

// ✅ API base URL
const API_URL = "http://localhost:8082";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState(""); 
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loginType, setLoginType] = useState("customer"); // "customer" or "owner"

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      // ✅ Call the actual login endpoint with JSON
      const response = await axios.post(`${API_URL}/auth/login`, {
        username,
        password
      }, {
        headers: { "Content-Type": "application/json" }
      });

      // ✅ Extract role from response
      const role = response.data.role;

      // ✅ Save auth info in localStorage
      localStorage.setItem("auth", JSON.stringify({ 
  username, 
  role,
  token: response.data.token,
  userId: response.data.userId // STORE USER ID
}));

      setMessage("✅ Login successful!");

      setTimeout(() => {
        navigate(role === "OWNER" ? "/orders" : "/menu");
      }, 1000);

    } catch (err) {
      console.error("Login error:", err);
      
      if (err.response?.status === 401) {
        setMessage("❌ Invalid username or password!");
      } else if (err.response?.status === 500) {
        setMessage("❌ Server error. Try again later.");
      } else if (err.code === "NETWORK_ERROR") {
        setMessage("❌ Cannot connect to server. Check if backend is running.");
      } else {
        setMessage("❌ Login failed! Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // ---------- Styles ----------
  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  const cardContainer = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    maxWidth: "450px"
  };

  const cardStyle = {
    backgroundColor: "#fff",
    padding: "2.5rem",
    borderRadius: "20px",
    boxShadow: "0 15px 35px rgba(0, 0, 0, 0.2)",
    width: "100%",
    textAlign: "center"
  };

  const titleStyle = {
    marginBottom: "1.5rem",
    fontSize: "2rem",
    fontWeight: "bold",
    color: "#2c3e50",
    background: "linear-gradient(45deg, #667eea, #764ba2)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  };

  const toggleContainerStyle = {
    display: "flex",
    justifyContent: "center",
    marginBottom: "1.5rem",
    backgroundColor: "#f8f9fa",
    borderRadius: "10px",
    padding: "5px"
  };

  const toggleButtonStyle = {
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
    flex: 1,
    margin: "0 5px"
  };

  const activeToggleStyle = {
    ...toggleButtonStyle,
    background: "linear-gradient(45deg, #667eea, #764ba2)",
    color: "white"
  };

  const inactiveToggleStyle = {
    ...toggleButtonStyle,
    background: "transparent",
    color: "#6c757d"
  };

  const messageStyle = {
    color: "#e74c3c",
    marginBottom: "1rem",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: "#fadbd8",
    fontWeight: "500"
  };

  const successMessageStyle = {
    color: "#27ae60",
    marginBottom: "1rem",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: "#d5f4e6",
    fontWeight: "500"
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 15px",
    margin: "10px 0",
    borderRadius: "10px",
    border: "2px solid #ddd",
    fontSize: "1rem",
    transition: "all 0.3s ease",
    boxSizing: "border-box"
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "1rem",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(45deg, #ff758c, #ff7eb3)",
    color: "white",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(255, 117, 140, 0.3)"
  };

  const loadingButtonStyle = {
    ...buttonStyle,
    opacity: 0.7,
    cursor: "not-allowed"
  };

  const linkStyle = {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "600",
    transition: "all 0.3s ease"
  };

  return (
    <div style={containerStyle}>
      <div style={cardContainer}>
        <div style={cardStyle}>
          <h2 style={titleStyle}>🏨 HotelApp Login</h2>

          {/* Login Type Toggle */}
          <div style={toggleContainerStyle}>
            <button
              style={loginType === "customer" ? activeToggleStyle : inactiveToggleStyle}
              onClick={() => setLoginType("customer")}
            >
              👤 Customer Login
            </button>
            <button
              style={loginType === "owner" ? activeToggleStyle : inactiveToggleStyle}
              onClick={() => setLoginType("owner")}
            >
              👑 Owner Login
            </button>
          </div>

          {message && (
            <div style={message.includes("✅") ? successMessageStyle : messageStyle}>
              {message}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={inputStyle}
              required
              disabled={isLoading}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
              required
              disabled={isLoading}
            />

            <button 
              type="submit" 
              style={isLoading ? loadingButtonStyle : buttonStyle}
              disabled={isLoading}
            >
              {isLoading ? "⏳ Logging in..." : "🚀 Login"}
            </button>
          </form>

          <p style={{ marginTop: "1.5rem", color: "#7f8c8d" }}>
            Don't have an account?{" "}
            <Link to="/register" style={linkStyle}>
              Register here
            </Link>
          </p>

          <div style={{ marginTop: "1rem", padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "10px" }}>
            <p style={{ fontSize: "0.9rem", color: "#666", margin: 0 }}>
              <strong>Demo Credentials:</strong><br />
              Owner: <code>owner / owner123</code><br />
              Customer: Register first
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;