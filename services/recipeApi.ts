import axios from 'axios';

// 1. Get the base URL from our environment variable
const VITE_API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// A simple in-memory store for the access token
let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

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
    const token = accessToken;

    console.log('Attaching token to request:', token);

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

// A flag to prevent infinite loops if the refresh token call also fails
let isRefreshing = false;
let failedQueue: Array<{ resolve: (token: string) => void, reject: (error: any) => void }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token as string);
    }
  });
  failedQueue = [];
};

// Interceptor to handle expired access tokens
recipeApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if the error is a 401 and we haven't already retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // If we are already refreshing, queue the request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers['Authorization'] = 'Bearer ' + token;
          return axios(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Call the refresh endpoint
        const { data } = await recipeApi.post('/auth/refresh');
        
        // Update the in-memory access token
        setAccessToken(data.AccessToken);
        
        // Update the header of the original request
        originalRequest.headers['Authorization'] = `Bearer ${data.AccessToken}`;
        
        processQueue(null, data.AccessToken);
        
        // Retry the original request
        return recipeApi(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        // If refresh fails, log the user out
        setAccessToken(null);
        // Here you would redirect to login, e.g., window.location.href = '/login';
        console.error('Session expired. Please log in again.');
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);

export default recipeApi;