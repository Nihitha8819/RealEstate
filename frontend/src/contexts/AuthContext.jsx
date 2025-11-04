import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

axios.defaults.baseURL = 'https://realestate-7k99.onrender.com';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isSeller, setIsSeller] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // --- Utility Functions ---

  const setAuthHeaders = (token) => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  };

  // --- Auth Flow ---

  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          setAuthHeaders(token);
          const response = await axios.get('/api/users/me'); 
          const loadedUser = response.data.data.user;
          setUser(loadedUser);
          setIsSeller(loadedUser.role === 'seller');
        } catch (error) {
          console.error('Failed to load user', error);
          // If token fails, clear it
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
          setIsSeller(false);
          setAuthHeaders(null);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, [token]);

  const login = async (formData) => {
    try {
      const response = await axios.post('/api/auth/login', formData); 
      const { token, user } = response.data.data;

      localStorage.setItem('token', token);
      setToken(token);
      setUser(user);
      setIsSeller(user.role === 'seller');
      setAuthHeaders(token);

      toast.success('Logged in successfully!');
      
      if (user.role === 'seller') {
        navigate('/dashboard');
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Login error', error);
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  const register = async (formData) => {
    try {
      const response = await axios.post('/api/auth/register', formData); 
      const { token, user } = response.data.data;

      localStorage.setItem('token', token);
      setToken(token);
      setUser(user);
      setIsSeller(user.role === 'seller');
      setAuthHeaders(token);

      toast.success('Registered successfully!');

      if (user.role === 'seller') {
        navigate('/dashboard');
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Registration error', error);
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setIsSeller(false);
    setAuthHeaders(null);
    toast.success('Logged out successfully');
    navigate('/login');
  };

  // --- Order Management Methods (New Feature) ---
  
  /**
   * Buyer: Sends an order/inquiry for a specific property.
   * @param {string} propertyId The ID of the property being inquired about.
   */
  const sendOrder = async (propertyId) => {
    if (!user) {
        toast.error("Please log in to send an order.");
        return;
    }
    try {
        await axios.post('/api/orders/send', { propertyId });
        toast.success('Order sent to seller!');
        return true;
    } catch (error) {
        console.error('Order sending error:', error);
        toast.error(error.response?.data?.message || 'Failed to send order');
        return false;
    }
  };

  /**
   * Fetches orders related to the logged-in user (buyer or seller).
   */
  const fetchOrders = async () => {
    if (!user) return [];
    try {
        // API endpoint must handle filtering based on user role (buyer vs. seller)
        const endpoint = isSeller ? '/api/orders/seller' : '/api/orders/buyer';
        const response = await axios.get(endpoint);
        return response.data.data.orders;
    } catch (error) {
        console.error('Error fetching orders:', error);
        toast.error('Failed to fetch orders.');
        return [];
    }
  };

  /**
   * Seller: Updates the status of an incoming order (Accept/Reject).
   * @param {string} orderId The ID of the order to update.
   * @param {string} status The new status ('accepted' or 'rejected').
   */
  const updateOrderStatus = async (orderId, status) => {
    if (!isSeller) {
        toast.error("Only sellers can manage order status.");
        return false;
    }
    try {
        await axios.put(`/api/orders/${orderId}`, { status });
        toast.success(`Order ${status} successfully!`);
        return true;
    } catch (error) {
        console.error('Order status update error:', error);
        toast.error(error.response?.data?.message || `Failed to update order status to ${status}`);
        return false;
    }
  };


  const value = {
    user,
    token,
    isSeller,
    loading,
    login,
    register,
    logout,
    sendOrder,      // New
    fetchOrders,    // New
    updateOrderStatus, // New
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
