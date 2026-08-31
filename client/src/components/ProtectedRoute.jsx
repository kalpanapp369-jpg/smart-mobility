import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { CardSkeleton } from '@/components/Skeleton';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardPath } from '@/utils/navigation';

export default function ProtectedRoute({ roles }) {
  const { user, isAuthenticated, initializing } = useAuth();
  const location = useLocation();

  if (initializing) {
    return (
      <div className="min-h-svh bg-neutral-50 md:pl-64">
        <div className="h-16 border-b border-neutral-200 bg-white" />
        <div className="p-8">
          <CardSkeleton />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location.pathname }} />;
  }

  if (roles?.length && !roles.includes(user.role)) {
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }

  return <Outlet />;
}
