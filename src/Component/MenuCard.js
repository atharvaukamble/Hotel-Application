import React from "react";
import { motion } from "framer-motion";

const MenuCard = ({ item }) => {
    const cardStyle = {
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        transition: "transform 0.3s ease",
        cursor: "pointer"
    };

    const hoverStyle = {
        transform: "scale(1.05)"
    };

    return (
        <motion.div
            style={cardStyle}
            whileHover={hoverStyle}
        >
            <h3 style={{ margin: "0 0 10px 0", color: "#2c3e50", fontSize: "1.2rem" }}>
                {item.name}
            </h3>
            <p style={{ margin: "0 0 10px 0", color: "#666", fontSize: "0.9rem" }}>
                {item.description}
            </p>
            <p style={{ margin: 0, color: "#667eea", fontWeight: "600" }}>
                ${item.price.toFixed(2)}
            </p>
        </motion.div>
    );
};

export default MenuCard;