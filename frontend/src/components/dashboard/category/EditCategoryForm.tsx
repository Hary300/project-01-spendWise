import type { SubmitEventHandler } from 'react';

interface EditCategoryFormProps {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  currentName: string;
  onEditCategoryNameChange: (value: string) => void;
  onCancel: () => void;
  isPending: boolean;
  errorMessage: string;
}

const EditCategoryForm = ({
  onSubmit,
  currentName,
  onEditCategoryNameChange,
  onCancel,
  isPending,
  errorMessage,
}: EditCategoryFormProps) => {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor='edit-category-name'>Category Name:</label>
      <input
        type='text'
        id='edit-category-name'
        name='name'
        required
        value={currentName}
        onChange={(e) => onEditCategoryNameChange(e.target.value)}
      />
      {errorMessage && <p className='text-red-500'>{errorMessage}</p>}
      <button type='button' onClick={onCancel} className='bg-gray-200'>
        Cancel
      </button>
      <button type='submit' className='bg-blue-500' disabled={isPending}>
        {isPending ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
};

export default EditCategoryForm;
