import React, { useEffect, useState, useRef } from "react";
import { getOrders, updateOrderStatus } from "../Api";
import axios from "axios";
import Chart from 'chart.js/auto';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingOrder, setUpdatingOrder] = useState(null);
    const [filterStatus, setFilterStatus] = useState("ALL");
    const [analytics, setAnalytics] = useState(null);
    const chartRef = useRef(null); // Store chart instance

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const auth = JSON.parse(localStorage.getItem("auth"));
                const response = await axios.get("http://localhost:8082/api/orders/analytics", {
                    headers: { Authorization: `Bearer ${auth.token}` }
                });
                setAnalytics(response.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAnalytics();
        fetchOrders();
    }, []);

    useEffect(() => {
        if (analytics) {
            const ctx = document.getElementById('statusChart')?.getContext('2d');
            if (ctx) {
                // Destroy existing chart if it exists
                if (chartRef.current) {
                    chartRef.current.destroy();
                }

                // Create new chart
                chartRef.current = new Chart(ctx, {
                    type: 'pie',
                    data: {
                        labels: ['Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled'],
                        datasets: [{
                            data: [
                                analytics.statusCounts.PENDING || 0,
                                analytics.statusCounts.PREPARING || 0,
                                analytics.statusCounts.READY || 0,
                                analytics.statusCounts.COMPLETED || 0,
                                analytics.statusCounts.CANCELLED || 0
                            ],
                            backgroundColor: ['#ff9800', '#2196f3', '#4caf50', '#607d8b', '#f44336']
                        }]
                    },
                    options: {
                        plugins: {
                            legend: { position: 'top' },
                            title: { display: true, text: 'Order Status Distribution' }
                        }
                    }
                });
            }
        }

        // Cleanup on unmount
        return () => {
            if (chartRef.current) {
                chartRef.current.destroy();
                chartRef.current = null;
            }
        };
    }, [analytics]);

    const fetchOrders = async () => {
        try {
            const response = await getOrders();
            setOrders(response.data);
        } catch (err) {
            console.error("Orders error:", err);
            setError("Failed to fetch orders. Please check if you're logged in as owner.");
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (orderId, newStatus) => {
        setUpdatingOrder(orderId);
        try {
            await updateOrderStatus(orderId, newStatus);
            // Update local state
            setOrders(orders.map(order => 
                order.id === orderId ? { ...order, status: newStatus } : order
            ));
        } catch (err) {
            console.error("Update error:", err);
            setError("Failed to update order status.");
        } finally {
            setUpdatingOrder(null);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "PENDING": return "#ff9800";
            case "PREPARING": return "#2196f3";
            case "READY": return "#4caf50";
            case "COMPLETED": return "#607d8b";
            case "CANCELLED": return "#f44336";
            default: return "#666";
        }
    };

    const getStatusOptions = (currentStatus) => {
        const allStatuses = ["PENDING", "PREPARING", "READY", "COMPLETED", "CANCELLED"];
        return allStatuses.filter(status => status !== currentStatus);
    };

    // Filter orders based on selected status
    const filteredOrders = filterStatus === "ALL" 
        ? orders 
        : orders.filter(order => order.status === filterStatus);

    // Sort orders by ID (newest first)
    const sortedOrders = [...filteredOrders].sort((a, b) => b.id - a.id);

    if (loading) {
        return (
            <div style={{ 
                padding: "40px", 
                textAlign: "center", 
                fontSize: "1.2rem",
                color: "#666"
            }}>
                📋 Loading customer orders...
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ 
                padding: "20px", 
                color: "red",
                textAlign: "center",
                backgroundColor: "#ffebee",
                borderRadius: "8px",
                margin: "20px"
            }}>
                ⚠️ {error}
            </div>
        );
    }

    return (
        <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
            {/* Header */}
            <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center",
                marginBottom: "30px",
                paddingBottom: "15px",
                borderBottom: "2px solid #e0e0e0",
                flexWrap: "wrap",
                gap: "15px"
            }}>
                <h1 style={{ 
                    color: "#2c3e50", 
                    margin: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px"
                }}>
                    📊 Customer Orders Dashboard
                </h1>
                
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    {/* Status Filter */}
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        style={{
                            padding: "8px 12px",
                            borderRadius: "6px",
                            border: "1px solid #ddd",
                            backgroundColor: "white"
                        }}
                    >
                        <option value="ALL">All Orders</option>
                        <option value="PENDING">Pending</option>
                        <option value="PREPARING">Preparing</option>
                        <option value="READY">Ready</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="CANCELLED">Cancelled</option>
                    </select>

                    <button 
                        onClick={fetchOrders}
                        style={{
                            padding: "8px 16px",
                            backgroundColor: "#667eea",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontWeight: "600"
                        }}
                    >
                        🔄 Refresh
                    </button>
                </div>
            </div>
            
            {/* Orders Summary */}
            <div style={{ 
                backgroundColor: "#f8f9fa", 
                padding: "20px", 
                borderRadius: "8px",
                marginBottom: "20px"
            }}>
                <h3 style={{ margin: "0 0 15px 0", color: "#495057" }}>
                    📈 Orders Summary
                </h3>
                <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
                    {["ALL", "PENDING", "PREPARING", "READY", "COMPLETED", "CANCELLED"].map(status => (
                        <div 
                            key={status} 
                            style={{ 
                                backgroundColor: status === "ALL" ? "#667eea" : getStatusColor(status),
                                color: "white",
                                padding: "10px 15px",
                                borderRadius: "8px",
                                minWidth: "120px",
                                textAlign: "center",
                                cursor: "pointer",
                                border: filterStatus === status ? "2px solid white" : "none"
                            }}
                            onClick={() => setFilterStatus(status)}
                        >
                            <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                                {status === "ALL" ? orders.length : orders.filter(order => order.status === status).length}
                            </div>
                            <div style={{ fontSize: "0.8rem" }}>
                                {status === "ALL" ? "TOTAL" : status}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Analytics Section */}
            {analytics && (
                <div style={{ backgroundColor: "#f8f9fa", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
                    <h3>📊 Analytics</h3>
                    <p>Total Orders: {analytics.totalOrders}</p>
                    <p>Total Revenue: ${analytics.totalRevenue.toFixed(2)}</p>
                    <canvas id="statusChart" width="400" height="400"></canvas>
                </div>
            )}

            {/* Orders List */}
            {sortedOrders.length === 0 ? (
                <div style={{ 
                    textAlign: "center", 
                    padding: "60px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "12px"
                }}>
                    <div style={{ fontSize: "4rem", marginBottom: "20px" }}>📦</div>
                    <h3 style={{ color: "#6c757d", marginBottom: "10px" }}>
                        {filterStatus === "ALL" ? "No orders yet" : `No ${filterStatus.toLowerCase()} orders`}
                    </h3>
                    <p style={{ color: "#868e96" }}>
                        {filterStatus === "ALL" 
                            ? "Customer orders will appear here when they place them." 
                            : `No orders with status: ${filterStatus}`
                        }
                    </p>
                </div>
            ) : (
                <div>
                    <div style={{ 
                        marginBottom: "15px", 
                        color: "#666",
                        fontSize: "0.9rem"
                    }}>
                        Showing {sortedOrders.length} of {orders.length} orders
                    </div>
                    
                    <div style={{ display: "grid", gap: "20px" }}>
                        {sortedOrders.map(order => (
                            <div key={order.id} style={{ 
                                border: "1px solid #e0e0e0",
                                borderRadius: "12px",
                                padding: "20px",
                                backgroundColor: "white",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                            }}>
                                {/* Order Header */}
                                <div style={{ 
                                    display: "flex", 
                                    justifyContent: "space-between", 
                                    alignItems: "flex-start",
                                    marginBottom: "15px",
                                    flexWrap: "wrap",
                                    gap: "10px"
                                }}>
                                    <div>
                                        <h3 style={{ margin: "0 0 5px 0", color: "#2c3e50" }}>
                                            Order #{order.id}
                                        </h3>
                                        <p style={{ margin: "0 0 5px 0", color: "#666" }}>
                                            👤 Customer: <strong>{order.customer?.username || "Unknown Customer"}</strong>
                                        </p>
                                        <p style={{ margin: "0 0 5px 0", color: "#666" }}>
                                            📅 Placed: {new Date(order.createdAt).toLocaleString()}
                                        </p>
                                        <p style={{ margin: "0 0 5px 0", color: "#666" }}>
                                            🔄 Updated: {new Date(order.updatedAt).toLocaleString()}
                                        </p>
                                    </div>
                                    
                                    {/* Status Badge and Update */}
                                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                        <span style={{
                                            backgroundColor: getStatusColor(order.status),
                                            color: "white",
                                            padding: "6px 16px",
                                            borderRadius: "20px",
                                            fontWeight: "600",
                                            fontSize: "0.9rem"
                                        }}>
                                            {order.status}
                                        </span>
                                        
                                        <select
                                            value=""
                                            onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                                            disabled={updatingOrder === order.id}
                                            style={{
                                                padding: "6px 12px",
                                                borderRadius: "6px",
                                                border: "1px solid #ddd",
                                                backgroundColor: "white"
                                            }}
                                        >
                                            <option value="">Change Status</option>
                                            {getStatusOptions(order.status).map(status => (
                                                <option key={status} value={status}>
                                                    Mark as {status}
                                                </option>
                                            ))}
                                        </select>
                                        
                                        {updatingOrder === order.id && (
                                            <span style={{ color: "#666", fontSize: "0.9rem" }}>🔄 Updating...</span>
                                        )}
                                    </div>
                                </div>

                                {/* Order Items */}
                                <div style={{ marginBottom: "15px" }}>
                                    <h4 style={{ margin: "0 0 10px 0", color: "#495057" }}>📦 Order Items:</h4>
                                    <ul style={{ 
                                        margin: 0, 
                                        padding: 0,
                                        listStyle: "none"
                                    }}>
                                        {order.items?.map((item, index) => (
                                            <li key={index} style={{ 
                                                padding: "8px 0",
                                                borderBottom: "1px solid #f0f0f0",
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center"
                                            }}>
                                                <div>
                                                    <span style={{ fontWeight: "500" }}>{item.name}</span>
                                                    <p style={{ margin: "2px 0 0 0", color: "#666", fontSize: "0.9rem" }}>
                                                        {item.description}
                                                    </p>
                                                </div>
                                                <span style={{ color: "#667eea", fontWeight: "600" }}>
                                                    ${item.price}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Order Summary */}
                                <div style={{ 
                                    display: "flex", 
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    paddingTop: "15px",
                                    borderTop: "2px solid #f0f0f0"
                                }}>
                                    <div style={{ color: "#666", fontSize: "0.9rem" }}>
                                        Total Items: {order.items?.length}
                                    </div>
                                    <div style={{ 
                                        fontWeight: "600",
                                        color: "#2c3e50",
                                        fontSize: "1.2rem"
                                    }}>
                                        💰 Total: $
                                        {order.items?.reduce((total, item) => total + item.price, 0).toFixed(2)}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orders;