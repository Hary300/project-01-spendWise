import type { SubmitEventHandler } from 'react';

interface AddExpenseFormProps {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  amount: string;
  onAmountChange: (value: string) => void;
  isPending: boolean;
  onCancel: () => void;
  categoryName: string;
  errorMessage: string;
  spendingDate: string;
  onSpendingDateChange: (value: string) => void;
}

const AddExpenseForm = ({
  onSubmit,
  amount,
  onAmountChange,
  isPending,
  onCancel,
  categoryName,
  errorMessage,
  spendingDate,
  onSpendingDateChange,
}: AddExpenseFormProps) => {
  return (
    <form onSubmit={onSubmit}>
      <h2>{categoryName}</h2>
      <label htmlFor='amount'>Amount</label>
      <input
        type='number'
        name='amount'
        id='amount'
        value={amount}
        min={0}
        required
        onChange={(e) => onAmountChange(e.target.value)}
      />
      {errorMessage && <p className='text-red-500'>{errorMessage}</p>}
      <label htmlFor='spending-date'>Date</label>
      <input
        type='date'
        name='spendingDate'
        id='spending-date'
        value={spendingDate}
        required
        onChange={(e) => onSpendingDateChange(e.target.value)}
      />
      <button type='button' onClick={onCancel} className='bg-gray-200'>
        Cancel
      </button>
      <button type='submit' disabled={isPending} className='bg-blue-500'>
        {isPending ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
};

export default AddExpenseForm;
