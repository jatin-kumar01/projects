import React, { useContext } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, role, loading } = useContext(AuthContext);
  const location = useLocation();

  // 1. Block navigation while session initialization is in progress
  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
          <p className="text-sm font-medium text-dark-400">Authenticating session...</p>
        </div>
      </div>
    );
  }

  // 2. Redirect to login if user is unauthenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 3. Strict Role-Based Permission Check
  if (allowedRoles && allowedRoles.length > 0) {
    const currentRole = (role || '').replace('ROLE_', '').toUpperCase();
    const normalizedAllowed = allowedRoles.map(r => r.replace('ROLE_', '').toUpperCase());
    
    if (!normalizedAllowed.includes(currentRole)) {
      console.warn(`[ROLE-GUARD] Access denied for role ${currentRole} on path ${location.pathname}. Required: ${normalizedAllowed.join(', ')}`);
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <Outlet />;
}
