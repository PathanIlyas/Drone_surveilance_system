import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sentinel_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('sentinel_token');
      localStorage.removeItem('sentinel_user');
    }
    return Promise.reject(error);
  }
);

export default api;

export const healthCheck = () => api.get('/health');

export const loginRequest = (credentials) => api.post('/auth/login', credentials);

export const fetchDashboard = () => api.get('/dashboard');

export const fetchThreats = (params) => api.get('/threats', { params });

export const fetchMissions = () => api.get('/missions');

export const fetchReports = (type) => api.get(`/reports/${type}`);
