import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, requiredRole }) {
  const { token, role } = useAuth();

  // Redirect unauthenticated users to LoginPage
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Redirect non-agents away from agent-only routes
  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/my-parcels" replace />;
  }

  return children;
}
