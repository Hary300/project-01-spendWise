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
    <form onSubmit={onSubmit}>
      <label htmlFor='create-category-name'>Category Name: </label>
      <input
        type='text'
        id='create-category-name'
        name='name'
        required
        value={categoryName}
        onChange={(e) => onCategoryNameChange(e.target.value)}
      />
      {errorMessage && <p className='text-red-500'>{errorMessage}</p>}
      <button type='button' onClick={onCancel} className='bg-gray-200'>
        Cancel
      </button>
      <button type='submit' disabled={isPending} className='bg-blue-500'>
        {isPending ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
};

export default CreateCategoryForm;
