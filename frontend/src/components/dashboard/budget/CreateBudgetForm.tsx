import type { SubmitEventHandler } from 'react';

interface CreateBudgetFormProps {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  errorMessage: string;
  totalBudget: string;
  onTotalBudgetChange: (value: string) => void;
  onCancel: () => void;
  isPending: boolean;
}

const CreateBudgetForm = ({
  onSubmit,
  errorMessage,
  totalBudget,
  onTotalBudgetChange,
  onCancel,
  isPending,
}: CreateBudgetFormProps) => {
  return (
    <div className='flex w-full flex-col gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xl'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-text-primary'>
          Create Monthly Budget
        </h2>
        <p className='text-sm text-text-muted'>
          Set your total budget for this month.
        </p>
      </div>
      <form onSubmit={onSubmit} noValidate className='flex flex-col gap-5'>
        <div className='flex flex-col gap-2'>
          <label
            htmlFor='total-budget'
            className='text-sm font-medium text-text-primary'
          >
            Total Budget
          </label>
          <input
            id='total-budget'
            name='total-budget'
            type='number'
            min={0}
            aria-required='true'
            aria-invalid={!!errorMessage}
            aria-describedby={errorMessage ? 'create-budget-error' : undefined}
            placeholder='e.g. 5000000'
            value={totalBudget}
            onChange={(e) => onTotalBudgetChange(e.target.value)}
            className='rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-primary'
          />
        </div>

        {errorMessage && (
          <p
            id='create-budget-error'
            className='rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500'
          >
            {errorMessage}
          </p>
        )}

        <div className='flex justify-end gap-3'>
          <button
            type='button'
            onClick={onCancel}
            className='rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-background'
          >
            Cancel
          </button>
          <button
            type='submit'
            disabled={isPending}
            className='rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50'
          >
            {isPending ? 'Creating...' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateBudgetForm;
