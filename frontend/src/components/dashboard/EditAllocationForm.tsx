import type { SubmitEventHandler } from 'react';

interface EditAllocationFormProps {
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  onCancel: () => void;
  currentAmount: string;
  onEditAllocationChange: (value: string) => void;
  isPending: boolean;
  allocationName: string;
  errorMessage: string;
}

const EditAllocationForm = ({
  onSubmit,
  onCancel,
  currentAmount,
  onEditAllocationChange,
  isPending,
  allocationName,
  errorMessage,
}: EditAllocationFormProps) => {
  return (
    <form onSubmit={onSubmit}>
      <h2>{allocationName}</h2>
      <label htmlFor='amount'>Amount</label>
      <input
        type='number'
        name='amount'
        id='amount'
        min={0}
        required
        value={currentAmount}
        onChange={(e) => onEditAllocationChange(e.target.value)}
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

export default EditAllocationForm;
