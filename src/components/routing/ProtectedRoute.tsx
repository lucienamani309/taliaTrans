import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { ROLE } from '../../types/auth';
import { isTokenValid } from '../../services/authService';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: ROLE[];
}

export const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
  const location = useLocation();
  const { user, token, logout } = useAuthStore();

  if (!token || !isTokenValid(token)) {
    if (token) {
      logout();
    }
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!user || !token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

