import { useForm } from 'react-hook-form';
import {
  registerSchema,
  type RegisterFormData,
} from '../../schema/auth/register.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { isAxiosError } from 'axios';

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

  const onSubmit = (data: RegisterFormData) => {
    try {
      console.log(data);
    } catch (error) {
      if (isAxiosError<{ message: string }>(error)) {
        console.log('error');
      }
    }
  };
  return (
    <>
      <h1>Register</h1>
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

        <button type='submit'>Register</button>
      </form>
    </>
  );
};

export default RegisterPage;
