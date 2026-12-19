import type { SubmitEventHandler } from 'react';

interface EditSpentFormProps {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  currentTotalSpent: string;
  onEditSpentChange: (value: string) => void;
  isPending: boolean;
  onCancel: () => void;
  categoryName: string;
  errorMessage: string;
}

const EditSpentForm = ({
  onSubmit,
  currentTotalSpent,
  onEditSpentChange,
  isPending,
  onCancel,
  categoryName,
  errorMessage,
}: EditSpentFormProps) => {
  return (
    <form onSubmit={onSubmit}>
      <p>{categoryName}</p>
      <label htmlFor='total-spent'>Total Spent</label>
      <input
        type='number'
        name='total-spent'
        id='total-spent'
        value={currentTotalSpent}
        min={0}
        onChange={(e) => onEditSpentChange(e.target.value)}
      />
      {errorMessage && <p className='text-red-500'>{errorMessage}</p>}
      <button type='button' onClick={onCancel}>
        Cancel
      </button>
      <button type='submit' disabled={isPending}>
        {isPending ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
};

export default EditSpentForm;
