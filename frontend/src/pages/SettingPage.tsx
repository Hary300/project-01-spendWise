import { useState } from 'react';
import { useAuth } from '../context/auth/useAuth';
import { useEditCurrency } from '../hooks/auth/useEditCurrency';
import { useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';

const SettingPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const {
    mutateAsync: editCurrencyMutation,
    isPending: isEditCurrencyPending,
  } = useEditCurrency();
  const [currency, setCurrency] = useState(user?.currency ?? 'IDR');
  const [errorMessage, setErrorMessage] = useState('');

  const handleEditCurrency = async () => {
    if (currency === user?.currency) return;
    try {
      setErrorMessage('');
      const response = await editCurrencyMutation({ currency });
      queryClient.setQueryData(['currentUser'], response.user);
    } catch (error) {
      if (isAxiosError(error)) {
        setErrorMessage(
          error.response?.data?.message ?? 'Failed to edit currency.'
        );
      } else {
        setErrorMessage('An unexpected error occurred.');
      }
    }
  };
  return (
    <div className='flex flex-col gap-6'>
      <h1 className='text-xl font-semibold text-text-primary'>Settings</h1>

      <div className='flex flex-col gap-4 rounded-xl border border-border bg-surface p-6'>
        <h2 className='text-base font-semibold text-text-primary'>Currency</h2>
        <p className='text-sm text-text-muted'>
          Choose your preferred currency for displaying monetary values.
        </p>
        <select
          value={currency}
          onChange={(e) => {
            setCurrency(e.target.value);
            setErrorMessage('');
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
        {errorMessage && <p className='text-sm text-red-500'>{errorMessage}</p>}

        <button
          type='button'
          onClick={handleEditCurrency}
          disabled={isEditCurrencyPending || currency === user?.currency}
          className='self-start rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60'
        >
          {isEditCurrencyPending ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
};

export default SettingPage;
