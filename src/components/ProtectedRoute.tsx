import { Navigate, useLocation } from 'react-router-dom';
import { useMovieStore } from '../store/useMovieStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isLoggedIn = useMovieStore((state) => state.isLoggedIn);
  const location = useLocation();

  // Redirect to login if the user is not signed in, and remember where they wanted to go
  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}