import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Protected route for admin-only pages
export const AdminRoute = ({ children }) => {
  const { isAdmin, isLoading } = useAuth();

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return isAdmin ? children : <Navigate to="/" />;
};

// Protected route for logged-in users
export const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return user ? children : <Navigate to="/login" />;
};
