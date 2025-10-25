import axios from 'axios';

// 1. Get the base URL from our environment variable
const VITE_API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// 2. Create an Axios instance with a pre-configured base URL
const recipeApi = axios.create({
  baseURL: VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // <-- ADD THIS to send cookies with requests
});

// 3. Use an interceptor to automatically add the JWT token to every request
recipeApi.interceptors.request.use(
  (config) => {
    // Get the token from localStorage
    const token = localStorage.getItem('authToken');

    // If the token exists, add the 'Authorization' header
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    // Handle request errors
    return Promise.reject(error);
  }
);

export default recipeApi;