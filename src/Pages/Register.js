import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (password !== confirmPassword) {
      setMessage("❌ Passwords do not match!");
      setIsLoading(false);
      return;
    }

    try {
      const res = await axios.post("http://localhost:8082/auth/register", {
        username,
        password,
        // 🔥 Role is forced to CUSTOMER by backend, no need to send it
      });

      setMessage("✅ Registration successful! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      if (err.response && err.response.status === 400) {
        setMessage("❌ Username already exists!");
      } else {
        setMessage("❌ Registration failed! Please try again.");
      }
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardContainer}>
        <div style={cardStyle}>
          <h2 style={titleStyle}>👤 Customer Registration</h2>
          <p style={{ color: "#6c757d", marginBottom: "1.5rem" }}>
            Create your customer account
          </p>

          {message && (
            <div style={message.includes("✅") ? successStyle : messageStyle}>
              {message}
            </div>
          )}

          <form onSubmit={handleRegister}>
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
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={inputStyle}
              required
              disabled={isLoading}
            />

            <button type="submit" style={buttonStyle} disabled={isLoading}>
              {isLoading ? "Creating Account..." : "Create Customer Account"}
            </button>
          </form>

          <p style={{ marginTop: "15px", textAlign: "center" }}>
            Already have an account?{" "}
            <Link
              to="/login"
              style={{ color: "#1e3c72", textDecoration: "none", fontWeight: "600" }}
            >
              Login here
            </Link>
          </p>

          <div style={{ marginTop: "1rem", padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "10px" }}>
            <p style={{ fontSize: "0.9rem", color: "#666", margin: 0 }}>
              <strong>Note:</strong> All registrations are for customer accounts only.
              Owner accounts are managed separately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ✅ Style objects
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
  maxWidth: "400px"
};

const cardStyle = {
  backgroundColor: "#fff",
  padding: "2rem",
  borderRadius: "15px",
  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
  width: "100%",
  textAlign: "center"
};

const titleStyle = {
  marginBottom: "0.5rem",
  fontSize: "1.8rem",
  fontWeight: "bold",
  color: "#2c3e50"
};

const messageStyle = {
  color: "#e74c3c",
  marginBottom: "1rem",
  padding: "10px",
  borderRadius: "8px",
  backgroundColor: "#fadbd8",
  fontWeight: "500"
};

const successStyle = {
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
  margin: "8px 0",
  borderRadius: "8px",
  border: "2px solid #ddd",
  fontSize: "1rem",
  transition: "all 0.3s ease",
  boxSizing: "border-box"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "1rem",
  borderRadius: "8px",
  border: "none",
  background: "linear-gradient(45deg, #667eea, #764ba2)",
  color: "white",
  fontSize: "1rem",
  fontWeight: "600",
  cursor: "pointer",
  transition: "all 0.3s ease"
};

export default Register;