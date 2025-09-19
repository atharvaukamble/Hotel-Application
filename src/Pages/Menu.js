import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MenuCard from "../Component/MenuCard"; // Updated path
import { motion } from "framer-motion";

const Menu = () => {
    const [menu, setMenu] = useState([]);
    const [cart, setCart] = useState([]);
    const [orderMessage, setOrderMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchMenu();
    }, []);

    const fetchMenu = async () => {
        try {
            const response = await axios.get("http://localhost:8082/api/menu");
            setMenu(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Menu error:", err);
            setLoading(false);
        }
    };

    const addToCart = (item) => {
        setCart([...cart, item]);
    };

    const removeFromCart = (itemId) => {
        setCart(cart.filter(item => item.id !== itemId));
    };

    const handlePlaceOrder = async () => {
        if (cart.length === 0) {
            setOrderMessage("🛒 Your cart is empty!");
            return;
        }
        try {
            const auth = JSON.parse(localStorage.getItem("auth"));
            if (!auth) {
                setOrderMessage("❌ Please login first!");
                return;
            }
            let customerId = auth.userId;
            if (!customerId) {
                const userResponse = await axios.get(`http://localhost:8082/auth/user/${auth.username}`);
                customerId = userResponse.data.id;
                localStorage.setItem("auth", JSON.stringify({ ...auth, userId: customerId }));
            }
            const order = {
                customerId: customerId,
                menuItemIds: cart.map(item => item.id)
            };
            const response = await axios.post("http://localhost:8082/api/orders", order, {
                headers: { Authorization: `Bearer ${auth.token}` }
            });
            setOrderMessage("✅ Order placed successfully!");
            setCart([]);
            navigate(`/order-confirmation/${response.data.id}`);
        } catch (err) {
            setOrderMessage("❌ Failed to place order. Please try again.");
            console.error(err);
        }
    };

    const menuGridStyle = {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px"
    };

    const cartStyle = {
        position: "fixed",
        right: "20px",
        top: "100px",
        width: "300px",
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        zIndex: 1000
    };

    if (loading) {
        return <div style={{ textAlign: "center", padding: "50px" }}>Loading menu...</div>;
    }

    return (
        <div style={{ position: "relative", minHeight: "100vh" }}>
            <h1 style={{ textAlign: "center", color: "#2c3e50", padding: "20px" }}>
                🍽️ Menu
            </h1>
            {orderMessage && (
                <div
                    style={{
                        position: "fixed",
                        top: "20px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        backgroundColor: orderMessage.includes("success") ? "#d4edda" : "#f8d7da",
                        color: orderMessage.includes("success") ? "#155724" : "#721c24",
                        padding: "15px 30px",
                        borderRadius: "8px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                        zIndex: 1000
                    }}
                >
                    {orderMessage}
                </div>
            )}
            <div style={menuGridStyle}>
                {menu.map(item => (
                    <div key={item.id} style={{ position: "relative" }}>
                        <MenuCard item={item} />
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => addToCart(item)}
                            style={{
                                width: "100%",
                                padding: "10px",
                                background: "linear-gradient(45deg, #667eea, #764ba2)",
                                color: "white",
                                border: "none",
                                borderRadius: "8px",
                                cursor: "pointer",
                                marginTop: "10px",
                                fontWeight: "600"
                            }}
                        >
                            ➕ Add to Cart
                        </motion.button>
                    </div>
                ))}
            </div>
            {cart.length > 0 && (
                <div style={cartStyle}>
                    <h3 style={{ margin: "0 0 15px 0", color: "#2c3e50" }}>
                        🛒 Cart ({cart.length})
                    </h3>
                    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px 0" }}>
                        {cart.map((item, index) => (
                            <li
                                key={index}
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    padding: "8px 0",
                                    borderBottom: "1px solid #e0e0e0"
                                }}
                            >
                                <span>{item.name}</span>
                                <div>
                                    <span style={{ marginRight: "10px", color: "#667eea" }}>
                                        ${item.price}
                                    </span>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        style={{
                                            backgroundColor: "#f44336",
                                            color: "white",
                                            border: "none",
                                            borderRadius: "4px",
                                            padding: "4px 8px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handlePlaceOrder}
                        style={{
                            width: "100%",
                            padding: "12px",
                            background: "linear-gradient(45deg, #2ecc71, #27ae60)",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            cursor: "pointer",
                            fontWeight: "600"
                        }}
                    >
                        🛵 Place Order
                    </motion.button>
                </div>
            )}
        </div>
    );
};

export default Menu;