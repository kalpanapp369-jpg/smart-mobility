import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

function titleFor(pathname) {
  if (pathname === ROUTES.LOGIN) return 'Sign in · RouteWise AI';
  if (pathname === ROUTES.REGISTER) return 'Create account · RouteWise AI';
  if (pathname === ROUTES.COMMUTER) return 'Home · RouteWise AI';
  if (pathname === ROUTES.COMMUTER_PLAN) return 'Plan a trip · RouteWise AI';
  if (pathname.startsWith('/commuter/trips/')) return 'Trip · RouteWise AI';
  if (pathname === ROUTES.DRIVER) return 'Jobs · RouteWise AI';
  if (pathname === ROUTES.DRIVER_HISTORY) return 'History · RouteWise AI';
  if (pathname.startsWith('/driver/trips/')) return 'On trip · RouteWise AI';
  if (pathname === ROUTES.ADMIN) return 'Operations · RouteWise AI';
  if (pathname.startsWith('/admin/trips/') && pathname !== ROUTES.ADMIN_TRIPS) {
    return 'Trip · RouteWise AI';
  }
  if (pathname === ROUTES.ADMIN_TRIPS) return 'Trips · RouteWise AI';
  if (pathname === ROUTES.ADMIN_FLEET) return 'Fleet · RouteWise AI';
  if (pathname === ROUTES.ADMIN_USERS) return 'Users · RouteWise AI';
  return 'Page not found · RouteWise AI';
}

export default function useDocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = titleFor(pathname);
  }, [pathname]);
}
