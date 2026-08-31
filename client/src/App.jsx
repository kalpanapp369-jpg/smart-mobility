import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { CityProvider } from '@/context/CityContext';
import DashboardLayout from '@/layouts/DashboardLayout';
import ErrorBoundary from '@/components/ErrorBoundary';
import DocumentTitle from '@/components/DocumentTitle';
import ProtectedRoute from '@/components/ProtectedRoute';
import GuestRoute from '@/components/GuestRoute';
import Toast from '@/components/Toast';
import LandingPage from '@/pages/LandingPage';
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import NotFoundPage from '@/pages/NotFoundPage';
import CommuterShell from '@/pages/commuter/CommuterShell';
import CommuterHomePage from '@/pages/commuter/CommuterHomePage';
import PlanTripPage from '@/pages/commuter/PlanTripPage';
import FareComparisonPage from '@/pages/commuter/FareComparisonPage';
import MetroTransitPage from '@/pages/commuter/MetroTransitPage';
import TrafficAlertsPage from '@/pages/commuter/TrafficAlertsPage';
import EcoSavingsPage from '@/pages/commuter/EcoSavingsPage';
import AiAssistantPage from '@/pages/commuter/AiAssistantPage';
import TripDetailPage from '@/pages/commuter/TripDetailPage';
import DriverHomePage from '@/pages/driver/DriverHomePage';
import DriverExecutePage from '@/pages/driver/DriverExecutePage';
import DriverHistoryPage from '@/pages/driver/DriverHistoryPage';
import DriverChargingPage from '@/pages/driver/DriverChargingPage';
import DriverEarningsPage from '@/pages/driver/DriverEarningsPage';
import DriverHeatmapsPage from '@/pages/driver/DriverHeatmapsPage';
import DriverSafetyPage from '@/pages/driver/DriverSafetyPage';
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import AdminTripsPage from '@/pages/admin/AdminTripsPage';
import AdminTripDetailPage from '@/pages/admin/AdminTripDetailPage';
import AdminFleetPage from '@/pages/admin/AdminFleetPage';
import AdminTrafficPage from '@/pages/admin/AdminTrafficPage';
import AdminGridPage from '@/pages/admin/AdminGridPage';
import AdminAnalyticsPage from '@/pages/admin/AdminAnalyticsPage';
import AdminUsersPage from '@/pages/admin/AdminUsersPage';
import { ROUTES } from '@/constants/routes';
import { ROLES } from '@/constants/roles';

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <CityProvider>
            <DocumentTitle />
            <Toast />
            <Routes>
              <Route path="/" element={<LandingPage />} />

              <Route element={<GuestRoute />}>
                <Route path={ROUTES.LOGIN} element={<LoginPage />} />
                <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
              </Route>

              <Route element={<ProtectedRoute roles={[ROLES.COMMUTER]} />}>
                <Route element={<DashboardLayout title="Home" />}>
                  <Route element={<CommuterShell />}>
                    <Route path={ROUTES.COMMUTER} element={<CommuterHomePage />} />
                    <Route path={ROUTES.COMMUTER_PLAN} element={<PlanTripPage />} />
                    <Route path={ROUTES.COMMUTER_FARES} element={<FareComparisonPage />} />
                    <Route path={ROUTES.COMMUTER_TRANSIT} element={<MetroTransitPage />} />
                    <Route path={ROUTES.COMMUTER_ALERTS} element={<TrafficAlertsPage />} />
                    <Route path={ROUTES.COMMUTER_ECO} element={<EcoSavingsPage />} />
                    <Route path={ROUTES.COMMUTER_ASSISTANT} element={<AiAssistantPage />} />
                    <Route path="/commuter/trips/:id" element={<TripDetailPage />} />
                  </Route>
                </Route>
              </Route>

              <Route element={<ProtectedRoute roles={[ROLES.DRIVER]} />}>
                <Route element={<DashboardLayout title="Cockpit" />}>
                  <Route path={ROUTES.DRIVER} element={<DriverHomePage />} />
                  <Route path={ROUTES.DRIVER_CHARGING} element={<DriverChargingPage />} />
                  <Route path={ROUTES.DRIVER_EARNINGS} element={<DriverEarningsPage />} />
                  <Route path={ROUTES.DRIVER_HEATMAPS} element={<DriverHeatmapsPage />} />
                  <Route path={ROUTES.DRIVER_HISTORY} element={<DriverHistoryPage />} />
                  <Route path={ROUTES.DRIVER_SAFETY} element={<DriverSafetyPage />} />
                  <Route path="/driver/trips/:id" element={<DriverExecutePage />} />
                </Route>
              </Route>

              <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
                <Route element={<DashboardLayout title="Operations" />}>
                  <Route path={ROUTES.ADMIN} element={<AdminDashboardPage />} />
                  <Route path={ROUTES.ADMIN_TRAFFIC} element={<AdminTrafficPage />} />
                  <Route path={ROUTES.ADMIN_GRID} element={<AdminGridPage />} />
                  <Route path={ROUTES.ADMIN_FLEET} element={<AdminFleetPage />} />
                  <Route path={ROUTES.ADMIN_TRIPS} element={<AdminTripsPage />} />
                  <Route path="/admin/trips/:id" element={<AdminTripDetailPage />} />
                  <Route path={ROUTES.ADMIN_ANALYTICS} element={<AdminAnalyticsPage />} />
                  <Route path={ROUTES.ADMIN_USERS} element={<AdminUsersPage />} />
                </Route>
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </CityProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
