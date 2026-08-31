import axiosClient from './axiosClient.js';
import { setAccessToken, setRefreshToken, setUser, clearAuth, isValidJwtFormat } from '../utils/tokenStorage.js';

function normalizeRole(role) {
  if (!role) return 'ROLE_FREELANCER';
  const upper = role.toString().trim().toUpperCase();
  if (upper === 'ADMIN' || upper === 'ROLE_ADMIN' || upper.endsWith('ADMIN')) return 'ROLE_ADMIN';
  if (upper === 'CLIENT' || upper === 'ROLE_CLIENT' || upper.endsWith('CLIENT')) return 'ROLE_CLIENT';
  if (upper === 'FREELANCER' || upper === 'ROLE_FREELANCER' || upper.endsWith('FREELANCER')) return 'ROLE_FREELANCER';
  return upper.startsWith('ROLE_') ? upper : `ROLE_${upper}`;
}

export const authService = {
  login: async (credentials) => {
    // Purge any existing session BEFORE attempting login
    clearAuth();

    try {
      const res = await axiosClient.post('/auth/login', credentials);
      const data = res?.data || res;

      // Extract JWT tokens returned by real backend API
      const accessToken = data?.accessToken || data?.data?.accessToken;
      const refreshToken = data?.refreshToken || data?.data?.refreshToken;
      const roleStr = data?.role || data?.data?.role;
      const userId = data?.userId || data?.data?.userId;
      const email = data?.email || data?.data?.email || credentials.email;

      // REQUIREMENT 1 & 6: Store ONLY valid JWT access token
      if (accessToken && isValidJwtFormat(accessToken)) {
        setAccessToken(accessToken);
        if (refreshToken) {
          setRefreshToken(refreshToken);
        }

        const role = normalizeRole(roleStr || 'ROLE_FREELANCER');
        const userData = {
          id: userId || 'usr-1',
          email: email,
          role: role,
          name: data?.name || data?.fullName || (email ? email.split('@')[0] : 'Authenticated User')
        };

        // REQUIREMENT 2: Never store password
        delete userData.password;

        setUser(userData);
        return { success: true, data: { accessToken, refreshToken, user: userData } };
      }

      // REQUIREMENT 10: If no valid JWT is returned, reject with real error
      throw new Error('Authentication failed: Backend did not return a valid JWT access token.');
    } catch (error) {
      console.error('[AUTH-SERVICE] Backend authentication failed:', error);
      // REQUIREMENT 10: Do NOT silently switch to mock authentication. Display real error.
      clearAuth();
      const errorMsg = typeof error === 'string'
        ? error
        : error.message || error.response?.data?.message || 'Authentication failed. Please check your credentials.';
      throw new Error(errorMsg);
    }
  },

  getProfile: async () => {
    try {
      const res = await axiosClient.get('/auth/me');
      const data = res?.data || res;
      if (data && data.role) {
        data.role = normalizeRole(data.role);
      }
      return data;
    } catch (error) {
      return null;
    }
  },

  register: async (payload) => {
    try {
      const res = await axiosClient.post('/auth/register', payload);
      return res;
    } catch (error) {
      const errorMsg = typeof error === 'string'
        ? error
        : error.message || error.response?.data?.message || 'Registration failed.';
      throw new Error(errorMsg);
    }
  },

  logout: () => {
    clearAuth();
  },

  forgotPassword: async (email) => {
    return await axiosClient.post('/auth/forgot-password', { email });
  },

  resetPassword: async (token, newPassword) => {
    return await axiosClient.post('/auth/reset-password', { token, newPassword });
  }
};
