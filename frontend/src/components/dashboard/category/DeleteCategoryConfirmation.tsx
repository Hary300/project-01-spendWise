import { AlertTriangle } from 'lucide-react';

interface DeleteCategoryConfirmationProps {
  onConfirm: () => void;
  onCancel: () => void;
  categoryName: string;
  isPending: boolean;
  errorMessage: string;
}

const DeleteCategoryConfirmation = ({
  onConfirm,
  onCancel,
  categoryName,
  isPending,
  errorMessage,
}: DeleteCategoryConfirmationProps) => {
  return (
    <div className='flex w-full flex-col gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xl'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-text-primary'>
          Delete Category
        </h2>
        <p className='text-sm text-text-muted'>This action cannot be undone.</p>
      </div>

      <div className='flex gap-3 rounded-xl bg-red-500/10 p-4'>
        <AlertTriangle className='mt-0.5 h-5 w-5 shrink-0 text-red-500' />
        <p className='text-sm leading-relaxed text-text-primary'>
          Are you sure you want to delete{' '}
          <span className='font-medium'>"{categoryName}"</span>? The category,
          its allocation, and all associated spending data will be permanently
          deleted.
        </p>
      </div>
      {errorMessage && (
        <p className='rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500'>
          {errorMessage}
        </p>
      )}

      <div className='flex justify-end gap-3'>
        <button
          type='button'
          onClick={onConfirm}
          disabled={isPending}
          className='rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50'
        >
          {isPending ? 'Deleting...' : 'Yes, delete'}
        </button>
        <button
          type='button'
          onClick={onCancel}
          className='rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-background'
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default DeleteCategoryConfirmation;
