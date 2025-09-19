import React, { useEffect, useState } from "react";
import axios from "axios";

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const auth = JSON.parse(localStorage.getItem("auth"));

    useEffect(() => {
        const fetchOrders = async () => {
            if (!auth || !auth.userId) {
                setError("Please login to view your orders");
                setLoading(false);
                return;
            }
            try {
                const response = await axios.get(`http://localhost:8082/api/orders/customer/${auth.userId}`, {
                    headers: { Authorization: `Bearer ${auth.token}` }
                });
                setOrders(response.data);
            } catch (err) {
                setError("Failed to fetch order history");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return <div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>;
    if (error) return <div style={{ color: "red", textAlign: "center" }}>{error}</div>;

    return (
        <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
            <h1 style={{ color: "#2c3e50" }}>📜 Your Order History</h1>
            {orders.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px" }}>
                    <h3>No orders yet</h3>
                    <p>Place an order from the menu to see it here!</p>
                </div>
            ) : (
                <div style={{ display: "grid", gap: "20px" }}>
                    {orders.map(order => (
                        <div key={order.id} style={{ border: "1px solid #e0e0e0", padding: "20px", borderRadius: "12px" }}>
                            <h3>Order #{order.id}</h3>
                            <p>Status: {order.status}</p>
                            <p>📅 Placed: {new Date(order.createdAt).toLocaleString()}</p>
                            <p>🔄 Updated: {new Date(order.updatedAt).toLocaleString()}</p>
                            <h4>Items:</h4>
                            <ul>
                                {order.items.map(item => (
                                    <li key={item.id}>{item.name} - ${item.price}</li>
                                ))}
                            </ul>
                            <p>Total: ${order.items.reduce((total, item) => total + item.price, 0).toFixed(2)}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistory;