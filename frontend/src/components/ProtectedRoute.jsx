// frontend/src/components/ProtectedRoute.jsx

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Authentication Flow: Check JWT in localStorage
  const isAuthenticated = localStorage.getItem('authToken');

  // If authenticated, render the child route
  // Otherwise, navigate to the login page
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;