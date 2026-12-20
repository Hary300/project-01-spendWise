import type { SubmitEventHandler } from 'react';

interface CreateBudgetFormProps {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  errorMessage: string;
  totalBudget: string;
  onTotalBudgetChange: (value: string) => void;
  onCancel: () => void;
  isPending: boolean;
}

const CreateBudgetForm = ({
  onSubmit,
  errorMessage,
  totalBudget,
  onTotalBudgetChange,
  onCancel,
  isPending,
}: CreateBudgetFormProps) => {
  return (
    <div>
      <form onSubmit={onSubmit}>
        {errorMessage && <p>{errorMessage}</p>}

        <label htmlFor='total-budget'>Total Budget: </label>
        <input
          id='total-budget'
          name='total-budget'
          type='number'
          min={0}
          required
          placeholder='Enter total budget'
          value={totalBudget}
          onChange={(e) => onTotalBudgetChange(e.target.value)}
        />
        <button type='button' onClick={onCancel} className='bg-gray-300'>
          Cancel
        </button>
        <button type='submit' disabled={isPending} className='bg-green-400'>
          {isPending ? 'Creating...' : 'Create'}
        </button>
      </form>
    </div>
  );
};

export default CreateBudgetForm;
