import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoadingSpinner from './LoadingSpinner';

export default function ProtectedRoute({ allowedRoles }) {
  const { user, token, isAuthenticated, isCheckingAuth } = useSelector((state) => state.auth);
  const location = useLocation();
  const storedToken = localStorage.getItem('tribal_token');

  if (isCheckingAuth && storedToken) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <LoadingSpinner text="Verifying portal session..." />
      </div>
    );
  }

  if (!isAuthenticated || !user || !token || !storedToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
