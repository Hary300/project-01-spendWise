import { useForm } from 'react-hook-form';
import {
  loginSchema,
  type LoginFormData,
} from '../../schema/auth/login.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '../../context/auth/useAuth';
import { Link, useNavigate } from 'react-router';
import { useState } from 'react';
import { isAxiosError } from 'axios';
import spendWiseLogo from '../../assets/spendWise.svg';
import ThemeToggle from '../../components/ThemeToggle';

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(loginSchema),
  });
  const { login: loginMutation, isLoginPending } = useAuth();
  const navigate = useNavigate();

  const [errorMessage, setErrorMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (data: LoginFormData) => {
    setErrorMessage('');
    try {
      await loginMutation(data.email, data.password);
      navigate('/');
    } catch (error) {
      if (isAxiosError<{ message: string }>(error)) {
        setErrorMessage(error.response?.data.message ?? 'Failed to log in');
      } else {
        setErrorMessage('An unexpected error occurred. Please try again.');
      }
    }
  };
  return (
    <div className='relative flex min-h-screen items-center justify-center bg-background px-4 py-8'>
      <div className='absolute right-4 top-4'>
        <ThemeToggle />
      </div>
      <div className='flex w-full max-w-md flex-col gap-8 rounded-2xl border border-border bg-surface p-8 shadow-sm'>
        <div className='flex items-center gap-2'>
          <img src={spendWiseLogo} alt='SpendWise' className='h-9 w-auto' />
          <span className='text-xl font-bold text-primary'>SpendWise</span>
        </div>

        <div className='flex flex-col gap-2'>
          <h1 className='text-2xl font-bold text-text-primary'>Welcome Back</h1>
          <p className='text-sm text-text-muted'>
            Sign in to continue managing your finances.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className='flex flex-col gap-4'
        >
          {errorMessage && (
            <p
              role='alert'
              className='rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600'
            >
              {errorMessage}
            </p>
          )}
          <div className='flex flex-col gap-2'>
            <label
              htmlFor='email'
              className='text-sm font-medium text-text-primary'
            >
              Email
            </label>
            <input
              type='email'
              id='email'
              autoComplete='email'
              aria-required='true'
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              {...register('email')}
              className='rounded-lg border border-border bg-background px-3 py-2 text-sm text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'
            />
            {errors.email && (
              <p id='email-error' className='text-xs text-red-500'>
                {errors.email.message}
              </p>
            )}
          </div>

          <div className='flex flex-col gap-2'>
            <label
              htmlFor='password'
              className='text-sm font-medium text-text-primary'
            >
              Password
            </label>
            <div className='relative'>
              <input
                type={showPassword ? 'text' : 'password'}
                id='password'
                autoComplete='current-password'
                aria-required='true'
                aria-invalid={!!errors.password}
                aria-describedby={
                  errors.password ? 'password-error' : undefined
                }
                {...register('password')}
                className='w-full rounded-lg border border-border bg-background px-3 py-2 pr-16 text-sm text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'
              />
              <button
                type='button'
                onClick={() => setShowPassword((prev) => !prev)}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-primary hover:underline'
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && (
              <p id='password-error' className='text-xs text-red-500'>
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type='submit'
            disabled={isLoginPending}
            className='rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]'
          >
            {isLoginPending ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <Link
          to='/register'
          className='text-center text-sm font-medium text-primary transition-colors hover:underline'
        >
          Don't have an account? Create one
        </Link>
      </div>
    </div>
  );
};

export default LoginPage;
