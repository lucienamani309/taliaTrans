import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from './components/ui/Toaster';
import { PageLoading } from './components/PageLoading';
import { AppLayout } from './layouts/AppLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { ProtectedRoute } from './components/routing/ProtectedRoute';
import { ROLE } from './types/auth';

const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage'));
const DriversListPage = lazy(() => import('./pages/drivers/DriversListPage'));
const DriverProfilePage = lazy(() => import('./pages/drivers/DriverProfilePage'));
const RidersListPage = lazy(() => import('./pages/riders/RidersListPage'));
const RiderProfilePage = lazy(() => import('./pages/riders/RiderProfilePage'));
const TripsListPage = lazy(() => import('./pages/trips/TripsListPage'));
const TripDetailPage = lazy(() => import('./pages/trips/TripDetailPage'));
const TokensPage = lazy(() => import('./pages/tokens/TokensPage'));
const RevenuePage = lazy(() => import('./pages/revenue/RevenuePage'));
const LiveMapPage = lazy(() => import('./pages/map/LiveMapPage'));
const ReportsPage = lazy(() => import('./pages/reports/ReportsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function App() {
  return (
    <>
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route
            path="/login"
            element={
              <AuthLayout>
                <LoginPage />
              </AuthLayout>
            }
          />

          <Route
            path="/"
            element={
              <ProtectedRoute allowedRoles={[ROLE.ADMIN, ROLE.OPERATOR]}>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="drivers" element={<DriversListPage />} />
            <Route path="drivers/:id" element={<DriverProfilePage />} />
            <Route path="riders" element={<RidersListPage />} />
            <Route path="riders/:id" element={<RiderProfilePage />} />
            <Route path="trips" element={<TripsListPage />} />
            <Route path="trips/:id" element={<TripDetailPage />} />
            <Route path="tokens" element={<TokensPage />} />
            <Route path="revenue" element={<RevenuePage />} />
            <Route path="live-map" element={<LiveMapPage />} />
            <Route path="reports" element={<ReportsPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <Toaster />
    </>
  );
}

export default App;

