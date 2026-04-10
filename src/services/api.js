import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://milleraidelivery.co.uk/api';

const api = axios.create({ baseURL: BASE_URL, timeout: 10000 });

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('userToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getRestaurants = () => api.get('/restaurants');
export const getRestaurantMenu = (id) => api.get(`/restaurants/${id}/menu`);
export const placeOrder = (data) => api.post('/orders', data);
export const getOrderStatus = (orderId) => api.get(`/orders/${orderId}`);
export const getOrderHistory = () => api.get('/orders/history');
export const getUserProfile = () => api.get('/users/profile');
export const updateUserProfile = (data) => api.put('/users/profile', data);

export default api;
