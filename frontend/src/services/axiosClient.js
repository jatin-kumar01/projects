import axios from 'axios';
import {
  getAccessToken,
  setAccessToken,
  getRefreshToken,
  setRefreshToken,
  isValidJwtFormat,
  clearAuth
} from '../utils/tokenStorage.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000 // 15s timeout
});

// Request Interceptor: Attach valid JWT Bearer header ONLY
axiosClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token && isValidJwtFormat(token)) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Flag & queue to prevent concurrent refresh calls
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Response Interceptor: Automatically handles token refresh rotation & retries
axiosClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const requestUrl = originalRequest?.url || '';

    const isAuthRequest = requestUrl.includes('/auth/login') ||
                          requestUrl.includes('/auth/register') ||
                          requestUrl.includes('/auth/refresh');

    // Handle 401 Unauthorized errors for non-auth endpoints
    if (status === 401 && !isAuthRequest && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((newToken) => {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return axiosClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = getRefreshToken();

      if (refreshToken) {
        try {
          // Send request directly via clean axios instance to avoid interceptor loop
          const refreshResponse = await axios.post(
            `${API_BASE_URL}/auth/refresh`,
            { refreshToken },
            { headers: { 'Content-Type': 'application/json' } }
          );

          const resData = refreshResponse.data?.data || refreshResponse.data;
          const newAccessToken = resData?.accessToken;
          const newRefreshToken = resData?.refreshToken;

          if (newAccessToken && isValidJwtFormat(newAccessToken)) {
            setAccessToken(newAccessToken);
            if (newRefreshToken) {
              setRefreshToken(newRefreshToken);
            }

            axiosClient.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

            processQueue(null, newAccessToken);
            isRefreshing = false;

            return axiosClient(originalRequest);
          }
        } catch (refreshErr) {
          console.error('[AXIOS-REFRESH] Token refresh failed:', refreshErr);
          processQueue(refreshErr, null);
        }
      }

      // If refresh failed or no refresh token is present, perform full session clearance
      isRefreshing = false;
      clearAuth();
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
      return Promise.reject('Session expired. Please log in again.');
    }

    return Promise.reject(error.response?.data?.message || error.response?.data || error.message || 'Request failed.');
  }
);

export default axiosClient;
