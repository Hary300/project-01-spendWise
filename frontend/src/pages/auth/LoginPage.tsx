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
  const [errorMessage, setErrorMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormData) => {
    setErrorMessage('');
    try {
      await login(data.email, data.password);
      navigate('/dashboard');
    } catch (error) {
      if (isAxiosError<{ message: string }>(error)) {
        setErrorMessage(error.response?.data.message ?? 'Failed to Log in');
      }
      console.log(error);
    }
  };
  return (
    <>
      <h1>Login</h1>
      {errorMessage && <p>{errorMessage}</p>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor='email'>Email</label>
        <input type='email' id='email' {...register('email')} />
        {errors.email && <p>{errors.email.message}</p>}

        <label htmlFor='password'>Password</label>
        <input type='password' id='password' {...register('password')} />
        {errors.password && <p>{errors.password.message}</p>}

        <button type='submit' className='bg-green-300'>
          Login
        </button>
      </form>
      <Link to='/register' className='bg-blue-400'>
        To Register Page
      </Link>
    </>
  );
};

export default LoginPage;
