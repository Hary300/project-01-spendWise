import { useForm } from 'react-hook-form';
import {
  registerSchema,
  type RegisterFormData,
} from '../../schema/auth/register.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { isAxiosError } from 'axios';
import { useAuth } from '../../context/auth/useAuth';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import spendWiseLogo from '../../assets/spendWise.svg';
import ThemeToggle from '../../components/ThemeToggle';

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    resolver: zodResolver(registerSchema),
  });

  const { register: registerMutation, isRegisterPending } = useAuth();
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterFormData) => {
    setErrorMessage('');
    try {
      await registerMutation(data.username, data.email, data.password);
      navigate('/');
    } catch (error) {
      if (isAxiosError<{ message: string }>(error)) {
        setErrorMessage(error.response?.data.message ?? 'Failed to register');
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
          <h1 className='text-2xl font-bold text-text-primary'>
            Create an Account
          </h1>
          <p className='text-sm text-text-muted'>
            Sign up to start managing your finances.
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
              htmlFor='username'
              className='text-sm font-medium text-text-primary'
            >
              Username
            </label>
            <input
              type='text'
              id='username'
              autoComplete='username'
              aria-required='true'
              aria-invalid={!!errors.username}
              aria-describedby={errors.username ? 'username-error' : undefined}
              {...register('username')}
              className='rounded-lg border border-border bg-background px-3 py-2 text-sm text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'
            />
            {errors.username && (
              <p id='username-error' className='text-xs text-red-500'>
                {errors.username.message}
              </p>
            )}
          </div>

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
                autoComplete='new-password'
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

          <div className='flex flex-col gap-2'>
            <label
              htmlFor='confirmPassword'
              className='text-sm font-medium text-text-primary'
            >
              Confirm Password
            </label>

            <div className='relative'>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id='confirmPassword'
                autoComplete='new-password'
                aria-required='true'
                aria-invalid={!!errors.confirmPassword}
                aria-describedby={
                  errors.confirmPassword ? 'confirm-password-error' : undefined
                }
                {...register('confirmPassword')}
                className='w-full rounded-lg border border-border bg-background px-3 py-2 pr-16 text-sm text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'
              />
              <button
                type='button'
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-primary hover:underline'
              >
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.confirmPassword && (
              <p id='confirm-password-error' className='text-xs text-red-500'>
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type='submit'
            disabled={isRegisterPending}
            className='rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]'
          >
            {isRegisterPending ? 'Registering...' : 'Register'}
          </button>
        </form>
        <Link
          to='/login'
          className='text-center text-sm font-medium text-primary transition-colors hover:underline'
        >
          Already have an account? Log in
        </Link>
      </div>
    </div>
  );
};

export default RegisterPage;
