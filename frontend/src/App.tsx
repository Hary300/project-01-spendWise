import { Route, Routes } from 'react-router';
import LoginPage from './pages/auth/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import RegisterPage from './pages/auth/RegisterPage';
import GuestRoute from './components/auth/GuestRoute';

function App() {
  return (
    <>
      <span className='text-3xl font-bold text-purple-600'>SpendWise</span>

      <Routes>
        <Route
          path='/dashboard'
          element={
            <ProtectedRoute>
              <DashboardPage />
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
