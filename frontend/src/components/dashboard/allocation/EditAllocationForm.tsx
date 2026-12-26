import type { SubmitEventHandler } from 'react';

interface EditAllocationFormProps {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  onCancel: () => void;
  currentAmount: string;
  onEditAllocationChange: (value: string) => void;
  isPending: boolean;
  allocationName: string;
  errorMessage: string;
}

const EditAllocationForm = ({
  onSubmit,
  onCancel,
  currentAmount,
  onEditAllocationChange,
  isPending,
  allocationName,
  errorMessage,
}: EditAllocationFormProps) => {
  return (
    <div className='flex w-full flex-col gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xl'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-text-primary'>
          Edit {allocationName}
        </h2>
        <p className='text-sm text-text-muted'>
          Update the allocated amount for this budget.
        </p>
      </div>

      <form onSubmit={onSubmit} className='flex flex-col gap-5'>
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
            min={0}
            required
            value={currentAmount}
            onChange={(e) => onEditAllocationChange(e.target.value)}
            className='rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-primary'
          />
        </div>
        {errorMessage && (
          <p className='rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500'>
            {errorMessage}
          </p>
        )}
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

export default EditAllocationForm;
