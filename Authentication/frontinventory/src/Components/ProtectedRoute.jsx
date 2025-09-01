import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, requiredRole }) => {
  const token = sessionStorage.getItem('token');
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Decode the token to extract user role
  const payload = JSON.parse(atob(token.split('.')[1]));

  // If role does not match requiredRole, redirect to welcome or other page
  if (requiredRole && payload.role !== requiredRole) {
    return <Navigate to="/welcome" replace />;
  }

  return children; // render children (protected route) if token exists and role matches
};

export default ProtectedRoute;
