import type { SubmitEventHandler } from 'react';

interface CreateCategoryFormProps {
  categoryName: string;
  onCategoryNameChange: (value: string) => void;
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  onCancel: () => void;
  isPending: boolean;
  errorMessage: string;
}

const CreateCategoryForm = ({
  onSubmit,
  onCategoryNameChange,
  onCancel,
  isPending,
  categoryName,
  errorMessage,
}: CreateCategoryFormProps) => {
  return (
    <div className='flex w-full flex-col gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xl'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-text-primary'>
          Create Category
        </h2>
        <p className='text-sm text-text-muted'>
          Add a new category to organize your monthly budget.
        </p>
      </div>

      <form onSubmit={onSubmit} className='flex flex-col gap-5'>
        <div className='flex flex-col gap-2'>
          <label
            htmlFor='create-category-name'
            className='text-sm font-medium text-text-primary'
          >
            Category Name
          </label>
          <input
            type='text'
            id='create-category-name'
            name='name'
            required
            value={categoryName}
            onChange={(e) => onCategoryNameChange(e.target.value)}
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

export default CreateCategoryForm;
