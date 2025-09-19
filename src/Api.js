import axios from "axios";

const API_URL = "http://localhost:8082";

// Helper function to get auth header
const getAuthHeader = () => {
  const auth = JSON.parse(localStorage.getItem("auth"));
  if (auth && auth.token) {
    return {
      headers: {
        Authorization: `Bearer ${auth.token}`,
        "Content-Type": "application/json"
      }
    };
  }
  return {};
};

// For login - use JSON
export const loginUser = (credentials) => 
  axios.post(`${API_URL}/auth/login`, credentials, {
    headers: { "Content-Type": "application/json" }
  });

export const registerUser = (data) => 
  axios.post(`${API_URL}/auth/register`, data, {
    headers: { "Content-Type": "application/json" }
  });

export const getMenu = () => 
  axios.get(`${API_URL}/api/menu`);

export const placeOrder = (orderRequest) => 
  axios.post(`${API_URL}/api/orders`, orderRequest, getAuthHeader());

export const getOrders = () => 
  axios.get(`${API_URL}/api/orders`, getAuthHeader());

export const updateOrderStatus = (orderId, status) => 
  axios.put(`${API_URL}/api/orders/${orderId}/status?status=${status}`, {}, getAuthHeader());

export const validateSession = () => 
  axios.get(`${API_URL}/auth/validate`, getAuthHeader());

export const logoutUser = () => 
  axios.post(`${API_URL}/auth/logout`, {}, getAuthHeader());