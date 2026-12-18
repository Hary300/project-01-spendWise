import type { SubmitEventHandler } from 'react';

interface CreateCategoryFormProps {
  categoryName: string;
  onCategoryNameChange: (value: string) => void;
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  onCancel: () => void;
  isPending: boolean;
}

const CreateCategoryForm = ({
  onSubmit,
  onCategoryNameChange,
  onCancel,
  isPending,
  categoryName,
}: CreateCategoryFormProps) => {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor='name'>Name: </label>
      <input
        type='text'
        id='name'
        value={categoryName}
        onChange={(e) => onCategoryNameChange(e.target.value)}
      />
      <button type='button' onClick={onCancel}>
        Cancel
      </button>
      <button type='submit'>{isPending ? 'Saving...' : 'Save'}</button>
    </form>
  );
};

export default CreateCategoryForm;
