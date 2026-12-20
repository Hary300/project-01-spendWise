import type { SubmitEventHandler } from 'react';

interface EditBudgetFormProps {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  totalBudget: string;
  onCancel: () => void;
  onTotalBudgetChange: (value: string) => void;
  isEditPending: boolean;
}

const EditBudgetForm = ({
  onSubmit,
  totalBudget,
  onCancel,
  onTotalBudgetChange,
  isEditPending,
}: EditBudgetFormProps) => {
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor='total-budget'>Total Budget: </label>
      <input
        type='number'
        name='total-budget'
        id='total-budget'
        min={0}
        value={totalBudget}
        required
        onChange={(e) => onTotalBudgetChange(e.target.value)}
      />
      <button type='button' onClick={onCancel}>
        Cancel
      </button>
      <button type='submit' disabled={isEditPending}>
        {isEditPending ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
};

export default EditBudgetForm;
