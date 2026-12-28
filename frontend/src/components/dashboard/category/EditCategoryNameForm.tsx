import type { SubmitEventHandler } from 'react';

interface EditCategoryNameFormProps {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  originalName: string;
  editedName: string;
  onEditCategoryNameChange: (value: string) => void;
  onCancel: () => void;
  isPending: boolean;
  errorMessage: string;
}

const EditCategoryNameForm = ({
  onSubmit,
  originalName,
  editedName,
  onEditCategoryNameChange,
  onCancel,
  isPending,
  errorMessage,
}: EditCategoryNameFormProps) => {
  return (
    <div className='flex w-full flex-col gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xl'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-text-primary'>
          Edit Category
        </h2>
        <p className='text-sm text-text-muted'>
          Update the name of your budget category.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className='flex flex-col gap-5'>
        <div className='flex flex-col gap-2'>
          <label
            htmlFor='edit-category-name'
            className='text-sm font-medium text-text-primary'
          >
            Category Name
          </label>
          <input
            type='text'
            id='edit-category-name'
            name='name'
            aria-required='true'
            aria-invalid={!!errorMessage}
            aria-describedby={errorMessage ? 'category-name-error' : undefined}
            value={editedName}
            onChange={(e) => onEditCategoryNameChange(e.target.value)}
            className='rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-primary'
          />
        </div>
        {errorMessage && (
          <p
            id='category-name-error'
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
            className='rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50'
            disabled={isPending || editedName.trim() === originalName.trim()}
          >
            {isPending ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCategoryNameForm;
