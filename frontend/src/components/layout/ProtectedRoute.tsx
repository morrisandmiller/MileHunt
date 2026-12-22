import { useEffect, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useMileHuntStore } from '../../store/useMileHuntStore';
import type { AppMode } from '../../types';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: AppMode;
  authToastMessage?: string;
}

export function ProtectedRoute({
  children,
  requiredRole,
  authToastMessage = 'Please log in to access this page.',
}: ProtectedRouteProps) {
  const isAuthenticated = useMileHuntStore((s) => s.isAuthenticated);
  const user = useMileHuntStore((s) => s.user);
  const showToast = useMileHuntStore((s) => s.showToast);

  const needsAuth = !isAuthenticated || !user;
  const wrongRole = Boolean(
    !needsAuth && requiredRole && user?.role !== requiredRole
  );

  useEffect(() => {
    if (needsAuth) {
      showToast(authToastMessage, 'error');
    } else if (wrongRole) {
      showToast('Recruiter access required', 'error');
    }
  }, [needsAuth, wrongRole, authToastMessage, showToast]);

  if (needsAuth) {
    return <Navigate to="/login" replace />;
  }

  if (wrongRole) {
    return <Navigate to="/jobs" replace />;
  }

  return <>{children}</>;
}
