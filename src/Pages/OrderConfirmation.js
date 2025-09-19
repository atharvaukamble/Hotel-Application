import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const OrderConfirmation = () => {
    const { orderId } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const auth = JSON.parse(localStorage.getItem("auth"));
                const response = await axios.get(`http://localhost:8082/api/orders/${orderId}`, {
                    headers: { Authorization: `Bearer ${auth.token}` }
                });
                setOrder(response.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [orderId]);

    if (loading) return <div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>;

    return (
        <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
            <h1 style={{ color: "#2c3e50" }}>🎉 Order Confirmed!</h1>
            <p>Thank you for your order. You'll receive it soon!</p>
            {order && (
                <>
                    <h3>Order #{order.id}</h3>
                    <p>Status: {order.status}</p>
                    <p>📅 Placed: {new Date(order.createdAt).toLocaleString()}</p>
                    <p>🔄 Updated: {new Date(order.updatedAt).toLocaleString()}</p>
                    <h4>Items:</h4>
                    <ul style={{ listStyle: "none", padding: 0 }}>
                        {order.items.map(item => (
                            <li key={item.id}>{item.name} - ${item.price}</li>
                        ))}
                    </ul>
                    <p>Total: ${order.items.reduce((total, item) => total + item.price, 0).toFixed(2)}</p>
                    <p>Estimated Delivery: 30-45 minutes</p>
                </>
            )}
            <Link to="/menu" style={{ color: "#667eea", textDecoration: "none", fontWeight: "600" }}>
                Back to Menu
            </Link>
        </div>
    );
};

export default OrderConfirmation;