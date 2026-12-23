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
      <h2>{categoryName}</h2>
      <label htmlFor='total-spent'>Total Spent</label>
      <input
        type='number'
        name='total-spent'
        id='total-spent'
        value={currentTotalSpent}
        min={0}
        required
        onChange={(e) => onEditSpentChange(e.target.value)}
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

export default EditSpentForm;
