import React, { createContext, useState, useEffect } from 'react';
import { getAccessToken, getUser, setUser as setStoredUser, clearAuth, isValidJwtFormat } from '../utils/tokenStorage.js';
import { authService } from '../services/authService.js';

export const AuthContext = createContext();

export function normalizeRole(role) {
  if (!role) return null;
  const upper = role.toString().trim().toUpperCase();
  if (upper === 'ADMIN' || upper === 'ROLE_ADMIN' || upper.endsWith('ADMIN')) return 'ROLE_ADMIN';
  if (upper === 'CLIENT' || upper === 'ROLE_CLIENT' || upper.endsWith('CLIENT')) return 'ROLE_CLIENT';
  if (upper === 'FREELANCER' || upper === 'ROLE_FREELANCER' || upper.endsWith('FREELANCER')) return 'ROLE_FREELANCER';
  return upper.startsWith('ROLE_') ? upper : `ROLE_${upper}`;
}

export function getDashboardRouteForRole(userRole) {
  const normalized = normalizeRole(userRole);
  if (normalized === 'ROLE_ADMIN') return '/admin/dashboard';
  if (normalized === 'ROLE_CLIENT') return '/client/dashboard';
  if (normalized === 'ROLE_FREELANCER') return '/freelancer/dashboard';
  return '/login';
}

export function getDefaultPermissionsForRole(userRole) {
  const normalized = normalizeRole(userRole);
  if (normalized === 'ROLE_ADMIN') return ['READ', 'WRITE', 'DELETE', 'ADMIN_MANAGE', 'USER_MODERATE', 'SYSTEM_SETTINGS'];
  if (normalized === 'ROLE_CLIENT') return ['READ', 'WRITE', 'POST_JOB', 'HIRE_FREELANCER', 'FUND_ESCROW'];
  if (normalized === 'ROLE_FREELANCER') return ['READ', 'WRITE', 'SUBMIT_BID', 'SUBMIT_WORK', 'WITHDRAW_EARNINGS'];
  return [];
}

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null);
  const [token, setTokenState] = useState(null);
  const [loading, setLoading] = useState(true);

  // Synchronize auth state with backend profile on App Startup & Refresh
  const restoreSession = async () => {
    try {
      const storedToken = getAccessToken();

      if (storedToken && isValidJwtFormat(storedToken)) {
        // Query backend /auth/me to get the authoritative user role & claims
        try {
          const freshProfileRes = await authService.getProfile();
          const profileData = freshProfileRes?.data || freshProfileRes;
          if (profileData && (profileData.role || profileData.email)) {
            const freshRole = normalizeRole(profileData.role);
            if (!freshRole) {
              throw new Error('User profile from /auth/me missing valid role');
            }
            const updatedUser = {
              id: profileData.id || profileData.userId,
              email: profileData.email,
              name: profileData.fullName || profileData.name || (profileData.email ? profileData.email.split('@')[0] : 'User'),
              role: freshRole
            };
            setStoredUser(updatedUser);
            setUserState(updatedUser);
            setTokenState(storedToken);
            return;
          }
        } catch (profileErr) {
          console.warn('[AUTH-INIT] Backend /auth/me profile verification failed. Clearing session:', profileErr);
        }
      }

      // If token missing, invalid, or /auth/me failed -> Immediately logout
      clearAuth();
      setUserState(null);
      setTokenState(null);
    } catch (err) {
      console.error('[AUTH-INIT] Session restoration error:', err);
      clearAuth();
      setUserState(null);
      setTokenState(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    restoreSession();
  }, []);

  // Atomic Login Procedure: Purges previous session entirely before establishing new session
  const login = async (credentials) => {
    setLoading(true);
    // 1. Purge all prior user data & storage completely
    clearAuth();
    setUserState(null);
    setTokenState(null);

    try {
      // 2. Perform backend login
      const res = await authService.login(credentials);
      const resPayload = res?.data?.data || res?.data || res;
      const rawUser = resPayload?.user || resPayload;
      const accessToken = resPayload?.accessToken;

      // REQUIREMENT: Ensure ONLY valid JWT token is accepted
      if (!accessToken || !isValidJwtFormat(accessToken)) {
        throw new Error('Authentication failed: Backend did not issue a valid JWT token.');
      }

      // 3. Strictly normalize role returned from backend
      const normalizedRole = normalizeRole(rawUser?.role || resPayload?.role);
      if (!normalizedRole) {
        throw new Error('Authentication failed: Backend did not return a valid user role.');
      }

      const finalUser = {
        id: rawUser?.id || resPayload?.userId || `usr-${Date.now()}`,
        email: rawUser?.email || resPayload?.email || credentials.email,
        name: rawUser?.name || rawUser?.fullName || (credentials.email ? credentials.email.split('@')[0] : 'User'),
        role: normalizedRole
      };

      // 4. Save to storage & React state synchronously
      setStoredUser(finalUser);
      setUserState(finalUser);
      setTokenState(accessToken);

      const targetRoute = getDashboardRouteForRole(normalizedRole);

      return {
        success: true,
        user: finalUser,
        role: normalizedRole,
        targetRoute
      };
    } catch (err) {
      clearAuth();
      setUserState(null);
      setTokenState(null);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Atomic Logout Procedure: Completely clears all local/session storage & context state
  const logout = () => {
    clearAuth();
    setUserState(null);
    setTokenState(null);
  };

  // Profile update helper
  const updateUserProfile = (updatedData) => {
    if (!user) return;
    const normalizedRole = updatedData.role ? normalizeRole(updatedData.role) : user.role;
    const newUser = { ...user, ...updatedData, role: normalizedRole };
    setUserState(newUser);
    setStoredUser(newUser);
  };

  const currentRole = user?.role ? normalizeRole(user.role) : null;
  const permissions = user ? (user.permissions || getDefaultPermissionsForRole(currentRole)) : [];
  const isAuthenticated = !!user && !!token && isValidJwtFormat(token);
  const dashboardRoute = currentRole ? getDashboardRouteForRole(currentRole) : '/login';

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role: currentRole,
        permissions,
        isAuthenticated,
        dashboardRoute,
        getDashboardRouteForRole,
        normalizeRole,
        login,
        logout,
        restoreSession,
        updateUserProfile,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
