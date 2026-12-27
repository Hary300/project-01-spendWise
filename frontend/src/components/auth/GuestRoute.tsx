import type { ReactNode } from 'react';
import { useAuth } from '../../context/auth/useAuth';
import { Navigate } from 'react-router';

interface GuestRouteProps {
  children: ReactNode;
}

const GuestRoute = ({ children }: GuestRouteProps) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-background'>
        <div className='flex items-center gap-3 text-text-muted'>
          <div className='h-5 w-5 animate-spin rounded-full border-2 border-primary/30 border-t-primary' />
          <p className='text-sm'>Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to='/' replace />;
  }

  return <>{children}</>;
};

export default GuestRoute;
