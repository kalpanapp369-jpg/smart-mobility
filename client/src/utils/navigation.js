import { ROUTES } from '@/constants/routes';
import { ROLES } from '@/constants/roles';

export function getDashboardPath(role) {
  if (role === ROLES.DRIVER) return ROUTES.DRIVER;
  if (role === ROLES.ADMIN) return ROUTES.ADMIN;
  return ROUTES.COMMUTER;
}
