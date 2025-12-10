// frontend/src/api/api.js

import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api'; 

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Interceptor to attach the JWT token (Bearer <token>)
api.interceptors.request.use(config => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => {
  return Promise.reject(error);
});

// Interceptor to handle 401 Unauthorized (Redirect to login)
api.interceptors.response.use(response => response, error => {
    if (error.response && error.response.status === 401) {
        localStorage.removeItem('authToken');
        window.location.href = '/login'; 
    }
    return Promise.reject(error);
});

export default api;