import { Wallet } from 'lucide-react';
import { formatCurrency } from '../../../utils/formatCurrency';

interface AllocationRequiredModalProps {
  categoryName: string;
  onSetAllocation: () => void;
  onCancel: () => void;
  currency: string;
}

const AllocationRequiredModal = ({
  categoryName,
  onCancel,
  onSetAllocation,
  currency,
}: AllocationRequiredModalProps) => {
  return (
    <div className='flex w-full flex-col gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xl'>
      <div className='flex flex-col items-center gap-3 text-center'>
        <div className='flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-primary'>
          <Wallet className='h-8 w-8' />
        </div>

        <div className='flex flex-col gap-1'>
          <h2 className='text-lg font-semibold text-text-primary'>
            Allocation Required
          </h2>
          <p className='text-sm text-text-muted'>
            You need to set an allocation for this category before adding an
            expense.
          </p>
        </div>
      </div>

      <div className='flex flex-col gap-1'>
        <p className=' text-xs text-text-muted'>Category</p>
        <p className='font-semibold text-text-primary'>{categoryName}</p>
      </div>

      <div className='flex flex-col gap-1'>
        <p className='text-xs text-text-muted'>Current Allocation</p>
        <p className='font-semibold text-text-primary'>
          {formatCurrency(0, currency)}
        </p>
      </div>

      <div className='flex flex-col gap-3'>
        <button
          type='button'
          onClick={onSetAllocation}
          className='w-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90'
        >
          Set Allocation
        </button>
        <button
          type='button'
          onClick={onCancel}
          className='w-full rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-background'
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default AllocationRequiredModal;
