import { useNavigate } from 'react-router';
import { useAuth } from '../../context/auth/useAuth';

const DashboardPage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleClickLogout = () => {
    logout();
    navigate('/login');
    console.log('logged out');
  };
  return (
    <>
      <h1>Dashboard</h1>
      <button onClick={handleClickLogout}>Logout</button>
    </>
  );
};

export default DashboardPage;
