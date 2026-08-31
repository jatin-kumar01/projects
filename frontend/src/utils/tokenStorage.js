import { resetSharedChatStore } from './sharedChatStore.js';

const ACCESS_TOKEN_KEY = 'skillbid_access_token';
const REFRESH_TOKEN_KEY = 'skillbid_refresh_token';
const USER_KEY = 'skillbid_user_data';

export const isValidJwtFormat = (token) => {
  if (!token || typeof token !== 'string') return false;
  const parts = token.trim().split('.');
  // Compact JWS token has 3 parts (2 periods), compact JWE has 5 parts (4 periods)
  return parts.length === 3 || parts.length === 5;
};

export const getAccessToken = () => {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  if (token && isValidJwtFormat(token)) {
    return token;
  }
  if (token) {
    console.warn('[STORAGE] Invalid non-JWT token found in storage, purging:', token);
    localStorage.removeItem(ACCESS_TOKEN_KEY);
  }
  return null;
};

export const setAccessToken = (token) => {
  if (token && isValidJwtFormat(token)) {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  } else {
    console.error('[STORAGE-REJECT] Refusing to store invalid non-JWT access token:', token);
    localStorage.removeItem(ACCESS_TOKEN_KEY);
  }
};

export const removeAccessToken = () => localStorage.removeItem(ACCESS_TOKEN_KEY);

export const getRefreshToken = () => localStorage.getItem(REFRESH_TOKEN_KEY);

export const setRefreshToken = (refreshToken) => {
  if (refreshToken && typeof refreshToken === 'string') {
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  } else {
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  }
};

export const removeRefreshToken = () => localStorage.removeItem(REFRESH_TOKEN_KEY);

export const getUser = () => {
  const data = localStorage.getItem(USER_KEY);
  try {
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.error('[STORAGE] Error parsing user data:', e);
    return null;
  }
};

export const setUser = (user) => {
  if (user) {
    const cleanUser = { ...user };
    delete cleanUser.password; // Ensure password is NEVER stored
    localStorage.setItem(USER_KEY, JSON.stringify(cleanUser));
  } else {
    localStorage.removeItem(USER_KEY);
  }
};

export const removeUser = () => localStorage.removeItem(USER_KEY);

export const clearAuth = () => {
  try {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.clear();
    sessionStorage.clear();
    resetSharedChatStore();
  } catch (err) {
    console.error('[STORAGE] Error clearing storage:', err);
  }

  try {
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new Event('skillbid_auth_logout'));
  } catch (e) {
    // Ignore in non-browser context
  }
};
