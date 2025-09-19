import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const auth = JSON.parse(localStorage.getItem("auth")); // Check login
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("cart"); // Clear cart on logout
    navigate("/login");
  };

  const confirmLogout = () => {
    handleLogout();
    setShowLogoutModal(false);
  };

  const cancelLogout = () => {
    setShowLogoutModal(false);
  };

  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 40px",
    background: "linear-gradient(to right, #667eea, #764ba2)", // More vibrant gradient
    color: "white",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    fontWeight: "600",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    margin: "0 15px",
    padding: "8px 16px",
    borderRadius: "25px",
    transition: "all 0.3s ease",
    fontWeight: "500",
    background: "rgba(255, 255, 255, 0.1)",
  };

  const buttonStyle = {
    padding: "8px 20px",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    fontWeight: "bold",
    background: "linear-gradient(45deg, #ff758c, #ff7eb3)",
    color: "#fff",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(255, 117, 140, 0.3)",
  };

  const modalOverlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2000,
  };

  const modalContentStyle = {
    background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
    padding: "30px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
    maxWidth: "400px",
    width: "90%",
  };

  const modalButtonStyle = {
    padding: "10px 25px",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    fontWeight: "bold",
    margin: "0 10px",
    transition: "all 0.3s ease",
  };

  const confirmButtonStyle = {
    ...modalButtonStyle,
    background: "linear-gradient(45deg, #ff758c, #ff7eb3)",
    color: "white",
  };

  const cancelButtonStyle = {
    ...modalButtonStyle,
    background: "transparent",
    border: "2px solid #667eea",
    color: "#667eea",
  };

  return (
    <>
      <nav style={navStyle}>
        <div style={{ fontSize: "1.8rem", fontWeight: "bold", display: "flex", alignItems: "center", gap: "10px" }}>
          <span>🏨</span>
          <span>AK’s Kitchen</span>
          {auth && (
            <span style={{ fontSize: "0.9rem", fontWeight: "normal", marginLeft: "15px", opacity: 0.8 }}>
              Welcome, {auth.username}!
            </span>
          )}
        </div>
        
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Link 
            style={linkStyle} 
            to="/"
            onMouseOver={(e) => e.target.style.background = "rgba(255, 255, 255, 0.2)"}
            onMouseOut={(e) => e.target.style.background = "rgba(255, 255, 255, 0.1)"}
          >
            Home
          </Link>
          
          <Link 
            style={linkStyle} 
            to="/about"
            onMouseOver={(e) => e.target.style.background = "rgba(255, 255, 255, 0.2)"}
            onMouseOut={(e) => e.target.style.background = "rgba(255, 255, 255, 0.1)"}
          >
            About
          </Link>

          {!auth && (
            <>
              <Link 
                style={linkStyle} 
                to="/login"
                onMouseOver={(e) => e.target.style.background = "rgba(255, 255, 255, 0.2)"}
                onMouseOut={(e) => e.target.style.background = "rgba(255, 255, 255, 0.1)"}
              >
                Login
              </Link>
              <Link 
                style={linkStyle} 
                to="/register"
                onMouseOver={(e) => e.target.style.background = "rgba(255, 255, 255, 0.2)"}
                onMouseOut={(e) => e.target.style.background = "rgba(255, 255, 255, 0.1)"}
              >
                Register
              </Link>
            </>
          )}

          {auth && (
            <>
              <Link 
                style={linkStyle} 
                to="/menu"
                onMouseOver={(e) => e.target.style.background = "rgba(255, 255, 255, 0.2)"}
                onMouseOut={(e) => e.target.style.background = "rgba(255, 255, 255, 0.1)"}
              >
                🍽️ Menu
              </Link>
              
              {auth.role === "OWNER" && (
                <Link 
                  style={linkStyle} 
                  to="/orders"
                  onMouseOver={(e) => e.target.style.background = "rgba(255, 255, 255, 0.2)"}
                  onMouseOut={(e) => e.target.style.background = "rgba(255, 255, 255, 0.1)"}
                >
                  📋 Orders
                </Link>
              )}
              {auth && auth.role === "CUSTOMER" && (
    <Link 
        style={linkStyle} 
        to="/OrderHistory"
        onMouseOver={(e) => e.target.style.background = "rgba(255, 255, 255, 0.2)"}
        onMouseOut={(e) => e.target.style.background = "rgba(255, 255, 255, 0.1)"}
    >
        📜 Order History
    </Link>
)}
              
              <button
                style={buttonStyle}
                onMouseOver={(e) => e.target.style.background = "linear-gradient(45deg, #ff3b5c, #ff5c8d)"}
                onMouseOut={(e) => e.target.style.background = "linear-gradient(45deg, #ff758c, #ff7eb3)"}
                onClick={() => setShowLogoutModal(true)}
              >
                🚪 Logout
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <div style={{ fontSize: "3rem", marginBottom: "15px" }}>👋</div>
            <h3 style={{ color: "#2c3e50", marginBottom: "10px" }}>Ready to leave?</h3>
            <p style={{ color: "#7f8c8d", marginBottom: "25px" }}>
              Are you sure you want to logout from your account?
            </p>
            <div>
              <button 
                style={cancelButtonStyle}
                onMouseOver={(e) => {
                  e.target.style.background = "#667eea";
                  e.target.style.color = "white";
                }}
                onMouseOut={(e) => {
                  e.target.style.background = "transparent";
                  e.target.style.color = "#667eea";
                }}
                onClick={cancelLogout}
              >
                Cancel
              </button>
              <button 
                style={confirmButtonStyle}
                onMouseOver={(e) => e.target.style.background = "linear-gradient(45deg, #ff3b5c, #ff5c8d)"}
                onMouseOut={(e) => e.target.style.background = "linear-gradient(45deg, #ff758c, #ff7eb3)"}
                onClick={confirmLogout}
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;