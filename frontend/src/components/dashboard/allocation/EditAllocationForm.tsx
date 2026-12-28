import type { SubmitEventHandler } from 'react';
import { formatCurrency } from '../../../utils/formatCurrency';

interface EditAllocationFormProps {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  onCancel: () => void;
  editedAmount: string;
  originalAmount: string;
  onEditAllocationChange: (value: string) => void;
  isPending: boolean;
  allocationName: string;
  errorMessage: string;
  totalBudget: number;
  totalAllocated: number;
  currentAllocation: number;
  currency: string;
}

const EditAllocationForm = ({
  onSubmit,
  onCancel,
  editedAmount,
  originalAmount,
  onEditAllocationChange,
  isPending,
  allocationName,
  errorMessage,
  totalBudget,
  totalAllocated,
  currentAllocation,
  currency,
}: EditAllocationFormProps) => {
  const availableToAllocate =
    totalBudget - (totalAllocated - currentAllocation);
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

      <div className='flex flex-col gap-3 rounded-xl border border-border bg-background p-4'>
        <div className='flex justify-between text-sm'>
          <span className='text-text-muted'>Total Budget</span>
          <span className='font-medium text-text-primary'>
            {formatCurrency(totalBudget, currency)}
          </span>
        </div>

        <div className='flex justify-between text-sm'>
          <span className='text-text-muted'>Other Allocations</span>
          <span className='font-medium text-text-primary'>
            {formatCurrency(totalAllocated - currentAllocation, currency)}
          </span>
        </div>

        <div className='border-t border-border pt-3'>
          <div className='flex flex-col gap-1'>
            <span className='text-xs font-medium uppercase tracking-wide text-text-muted'>
              Maximum Allocation
            </span>
            <span className='text-2xl font-semibold text-primary'>
              {formatCurrency(availableToAllocate, currency)}
            </span>
            <p className='text-xs text-text-muted'>
              Maximum amount you can allocate to {allocationName}.
            </p>
          </div>
        </div>
      </div>

      <form noValidate onSubmit={onSubmit} className='flex flex-col gap-5'>
        <div className='flex flex-col gap-2'>
          <label
            htmlFor='amount'
            className='text-sm font-medium text-text-primary'
          >
            New Allocation Amount
          </label>
          <input
            type='number'
            name='amount'
            id='amount'
            min={0}
            aria-required='true'
            aria-invalid={!!errorMessage}
            aria-describedby={errorMessage ? 'amount-error' : undefined}
            value={editedAmount}
            onChange={(e) => onEditAllocationChange(e.target.value)}
            className='rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-primary'
          />
        </div>
        {errorMessage && (
          <p
            id='amount-error'
            className='rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500'
          >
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
            disabled={
              isPending || editedAmount.trim() === originalAmount.trim()
            }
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
