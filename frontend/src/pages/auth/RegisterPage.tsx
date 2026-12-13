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

const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: {
      username: '',
      email: '',
      password: '',
    },
    resolver: zodResolver(registerSchema),
  });

  const { register: registerMutation } = useAuth();
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterFormData) => {
    setErrorMessage('');
    try {
      await registerMutation(data.username, data.email, data.password);
      navigate('/dashboard');
    } catch (error) {
      if (isAxiosError<{ message: string }>(error)) {
        setErrorMessage(error.response?.data.message ?? 'Failed to register');
      }
    }
  };
  return (
    <>
      <h1>Register</h1>
      {errorMessage && <p>{errorMessage}</p>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor='username'>Username</label>
        <input type='text' id='username' {...register('username')} />
        {errors.username && <p>{errors.username.message}</p>}

        <label htmlFor='email'>Email</label>
        <input type='email' id='email' {...register('email')} />
        {errors.email && <p>{errors.email.message}</p>}

        <label htmlFor='password'>Password</label>
        <input type='password' id='password' {...register('password')} />
        {errors.password && <p>{errors.password.message}</p>}

        <button type='submit' className='bg-green-300'>
          Register
        </button>
      </form>
      <Link to='/login' className='bg-blue-400'>
        To Login Page
      </Link>
    </>
  );
};

export default RegisterPage;
