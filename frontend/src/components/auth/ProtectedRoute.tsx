import { Navigate } from 'react-router';
import { useAuth } from '../../context/auth/useAuth';
import type { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading, isAuthRequestError, retryAuth } =
    useAuth();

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

  if (isAuthRequestError) {
    return (
      <div className='flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center'>
        <div className='flex flex-col gap-2'>
          <h2 className='text-lg font-semibold text-text'>
            Unable to connect to server
          </h2>
          <p className='max-w-md text-sm text-text-muted'>
            We couldn't connect to SpendWise. Please check your internet
            connection or try again later.
          </p>
        </div>
        <button
          type='button'
          onClick={retryAuth}
          className='rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90'
        >
          Try again
        </button>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to='/login' replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
