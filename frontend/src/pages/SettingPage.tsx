import { useState, type SubmitEventHandler } from 'react';
import { useAuth } from '../context/auth/useAuth';
import { useEditCurrency } from '../hooks/auth/useEditCurrency';
import { useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { useEditUsername } from '../hooks/auth/useEditUsername';

const SettingPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    mutateAsync: editUsernameMutation,
    isPending: isEditUsernamePending,
  } = useEditUsername();

  const {
    mutateAsync: editCurrencyMutation,
    isPending: isEditCurrencyPending,
  } = useEditCurrency();

  const [username, setUsername] = useState(user?.username ?? '');
  const [currency, setCurrency] = useState(user?.currency ?? 'IDR');
  const [successUsernameMessage, setSuccessUsernameMessage] = useState('');
  const [successCurrencyMessage, setSuccessCurrencyMessage] = useState('');
  const [errorUsernameMessage, setErrorUsernameMessage] = useState('');
  const [errorCurrencyMessage, setErrorCurrencyMessage] = useState('');

  const handleEditUsername: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    if (username.trim() === user?.username) return;
    try {
      setErrorUsernameMessage('');
      setSuccessUsernameMessage('');
      const response = await editUsernameMutation({
        username: username.trim(),
      });
      queryClient.setQueryData(['currentUser'], response.user);
      setSuccessUsernameMessage('Username edited successfully.');
    } catch (error) {
      if (isAxiosError(error)) {
        setErrorUsernameMessage(
          error.response?.data?.message ?? 'Failed to edit username.'
        );
      } else {
        setErrorUsernameMessage('An unexpected error occurred.');
      }
    }
  };

  const handleEditCurrency: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    if (currency === user?.currency) return;
    try {
      setErrorCurrencyMessage('');
      setSuccessCurrencyMessage('');
      const response = await editCurrencyMutation({ currency });
      queryClient.setQueryData(['currentUser'], response.user);
      setSuccessCurrencyMessage('Currency edited successfully.');
    } catch (error) {
      if (isAxiosError(error)) {
        setErrorCurrencyMessage(
          error.response?.data?.message ?? 'Failed to edit currency.'
        );
      } else {
        setErrorCurrencyMessage('An unexpected error occurred.');
      }
    }
  };

  return (
    <>
      <div className='flex flex-col gap-6'>
        <h1 className='text-xl font-semibold text-text-primary'>Settings</h1>

        <div className='flex flex-col gap-6 rounded-xl border border-border bg-surface p-6'>
          <form onSubmit={handleEditUsername} className='flex flex-col gap-4'>
            <h2 className='text-base font-semibold text-text-primary'>
              Username
            </h2>

            <p className='text-sm text-text-muted'>
              Choose a username for your account.
            </p>
            <label
              htmlFor='username'
              className='text-sm font-medium text-text-primary'
            >
              Your username
            </label>
            <input
              type='text'
              name='username'
              id='username'
              value={username}
              maxLength={20}
              aria-required='true'
              aria-invalid={!!errorUsernameMessage}
              aria-describedby={
                errorUsernameMessage ? 'username-error' : undefined
              }
              onChange={(e) => {
                setUsername(e.target.value);
                setSuccessUsernameMessage('');
                setErrorUsernameMessage('');
              }}
              className='w-full max-w-sm rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary outline-none focus:border-primary'
            />
            {successUsernameMessage && (
              <p
                role='status'
                className='rounded-lg bg-green-500/10 px-3 py-2 text-sm text-green-600'
              >
                {successUsernameMessage}
              </p>
            )}
            {errorUsernameMessage && (
              <p
                id='username-error'
                role='alert'
                className='rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500'
              >
                {errorUsernameMessage}
              </p>
            )}
            <button
              type='submit'
              disabled={
                isEditUsernamePending || username.trim() === user?.username
              }
              className='self-start rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60'
            >
              {isEditUsernamePending ? 'Saving...' : 'Save Changes'}
            </button>
          </form>

          <div className='h-px bg-border'></div>

          <form onSubmit={handleEditCurrency} className='flex flex-col gap-4'>
            <h2 className='text-base font-semibold text-text-primary'>
              Currency
            </h2>
            <p className='text-sm text-text-muted'>
              Choose your preferred currency for displaying monetary values.
            </p>
            <label
              htmlFor='currency'
              className='text-sm font-medium text-text-primary'
            >
              Preferred currency
            </label>
            <select
              name='currency'
              id='currency'
              value={currency}
              aria-required='true'
              aria-invalid={!!errorCurrencyMessage}
              aria-describedby={
                errorCurrencyMessage ? 'currency-error' : undefined
              }
              onChange={(e) => {
                setCurrency(e.target.value);
                setSuccessCurrencyMessage('');
                setErrorCurrencyMessage('');
              }}
              className='w-full max-w-sm rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary outline-none focus:border-primary'
            >
              <option value='IDR'>IDR - Indonesian Rupiah</option>
              <option value='USD'>USD - US Dollar</option>
              <option value='EUR'>EUR - Euro</option>
              <option value='JPY'>JPY - Japanese Yen</option>
              <option value='MYR'>MYR - Malaysian Ringgit</option>
              <option value='SGD'>SGD - Singapore Dollar</option>
            </select>

            {successCurrencyMessage && (
              <p
                role='status'
                className='rounded-lg bg-green-500/10 px-3 py-2 text-sm text-green-600'
              >
                {successCurrencyMessage}
              </p>
            )}
            {errorCurrencyMessage && (
              <p
                id='currency-error'
                role='alert'
                className='rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500'
              >
                {errorCurrencyMessage}
              </p>
            )}

            <button
              type='submit'
              disabled={isEditCurrencyPending || currency === user?.currency}
              className='self-start rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60'
            >
              {isEditCurrencyPending ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default SettingPage;
