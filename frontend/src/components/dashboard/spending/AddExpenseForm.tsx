import type { SubmitEventHandler } from 'react';

interface AddExpenseFormProps {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  yearMonth: string;
  amount: string;
  onAmountChange: (value: string) => void;
  isPending: boolean;
  onCancel: () => void;
  categoryName: string;
  errorMessage: string;
  amountError: string;
  dateError: string;
  spendingDate: string;
  onSpendingDateChange: (value: string) => void;
  formattedMonth: string;
}

const AddExpenseForm = ({
  onSubmit,
  yearMonth,
  amount,
  onAmountChange,
  isPending,
  onCancel,
  categoryName,
  errorMessage,
  amountError,
  dateError,
  spendingDate,
  onSpendingDateChange,
  formattedMonth,
}: AddExpenseFormProps) => {
  const minDate = `${yearMonth}-01`;
  const [year, month] = yearMonth.split('-');
  const maxDate = new Date(Date.UTC(Number(year), Number(month), 0))
    .toISOString()
    .split('T')[0];
  return (
    <div className='flex w-full flex-col gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xl'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-text-primary'>Add Expense</h2>
        <p className='text-sm text-text-muted'>
          Record a new expense for {categoryName}.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className='flex flex-col gap-5'>
        {errorMessage && (
          <p
            role='alert'
            className='rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500'
          >
            {errorMessage}
          </p>
        )}
        <div className='flex flex-col gap-2'>
          <label
            htmlFor='amount'
            className='text-sm font-medium text-text-primary'
          >
            Amount
          </label>
          <input
            type='number'
            name='amount'
            id='amount'
            value={amount}
            aria-required='true'
            aria-invalid={!!amountError}
            aria-describedby={amountError ? 'amount-error' : undefined}
            onChange={(e) => onAmountChange(e.target.value)}
            className='rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-primary'
          />
        </div>
        {amountError && (
          <p
            id='amount-error'
            className='rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500'
          >
            {amountError}
          </p>
        )}

        <div className='flex flex-col gap-2'>
          <label
            htmlFor='spending-date'
            className='text-sm font-medium text-text-primary'
          >
            Date
          </label>
          <input
            type='date'
            name='spendingDate'
            id='spending-date'
            value={spendingDate}
            min={minDate}
            max={maxDate}
            aria-required='true'
            aria-invalid={!!dateError}
            aria-describedby={dateError ? 'date-error' : undefined}
            onChange={(e) => onSpendingDateChange(e.target.value)}
            className='rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-primary'
          />
          {dateError && (
            <p
              id='date-error'
              className='rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500'
            >
              {dateError}
            </p>
          )}
          <p className='text-xs text-text-muted'>
            You can only select dates in {formattedMonth}.
          </p>
        </div>

        <div className='flex justify-end gap-3'>
          <button
            type='button'
            onClick={onCancel}
            className='rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-background'
          >
            Cancel
          </button>
          <button
            type='submit'
            disabled={isPending}
            className='rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50'
          >
            {isPending ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddExpenseForm;
