import { Navigate, Outlet } from 'react-router-dom';
import { CardSkeleton } from '@/components/Skeleton';
import { useAuth } from '@/hooks/useAuth';
import { getDashboardPath } from '@/utils/navigation';

export default function GuestRoute() {
  const { user, isAuthenticated, initializing } = useAuth();

  if (initializing) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-neutral-50 p-6">
        <CardSkeleton className="w-full max-w-md" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }

  return <Outlet />;
}
