import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes } from 'react-router';
import ProtectedRoute from './components/auth/ProtectedRoute';
import GuestRoute from './components/auth/GuestRoute';
import MainLayout from './components/layout/MainLayout';
import { useDashboardMonth } from './hooks/dashboard/useDashboardMonth';
import { useAuth } from './context/auth/useAuth';

const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const SettingPage = lazy(() => import('./pages/SettingPage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));

function App() {
  const {
    yearMonth,
    formattedMonth,
    resetMonth,
    goToNextMonth,
    goToPreviousMonth,
  } = useDashboardMonth();

  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      resetMonth();
    }
  }, [isLoading, isAuthenticated, resetMonth]);

  return (
    <Suspense
      fallback={
        <div className='flex min-h-screen items-center justify-center'>
          <div className='flex items-center gap-3 text-text-muted'>
            <div className='h-5 w-5 animate-spin rounded-full border-2 border-primary/30 border-t-primary'></div>
            <p className='text-sm'>Loading page...</p>
          </div>
        </div>
      }
    >
      <Routes>
        <Route
          path='/'
          element={
            <ProtectedRoute>
              <MainLayout
                formattedMonth={formattedMonth}
                goToNextMonth={goToNextMonth}
                goToPreviousMonth={goToPreviousMonth}
              >
                <DashboardPage
                  yearMonth={yearMonth}
                  formattedMonth={formattedMonth}
                />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path='/settings'
          element={
            <ProtectedRoute>
              <MainLayout
                formattedMonth={formattedMonth}
                goToNextMonth={goToNextMonth}
                goToPreviousMonth={goToPreviousMonth}
              >
                <SettingPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path='/login'
          element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          }
        />
        <Route
          path='/register'
          element={
            <GuestRoute>
              <RegisterPage />
            </GuestRoute>
          }
        />
      </Routes>
    </Suspense>
  );
}

export default App;
