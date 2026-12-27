import { Route, Routes } from 'react-router';
import LoginPage from './pages/auth/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import RegisterPage from './pages/auth/RegisterPage';
import GuestRoute from './components/auth/GuestRoute';
import MainLayout from './components/layout/MainLayout';
import { useDashboardMonth } from './hooks/dashboard/useDashboardMonth';
import SettingPage from './pages/SettingPage';
import { useEffect } from 'react';
import { useAuth } from './context/auth/useAuth';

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
    <>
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
    </>
  );
}

export default App;
