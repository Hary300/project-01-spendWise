import { Route, Routes } from 'react-router';
import LoginPage from './pages/auth/LoginPage';
import DashboardPage from './pages/auth/DashboardPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import RegisterPage from './pages/auth/RegisterPage';

function App() {
  return (
    <>
      <h1 className='text-3xl font-bold text-purple-600'>SpendWise</h1>

      <Routes>
        <Route
          path='/dashboard'
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} />
      </Routes>
    </>
  );
}

export default App;
