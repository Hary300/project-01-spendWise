interface DeleteCategoryConfirmationProps {
  onConfirm: () => void;
  onCancel: () => void;
  categoryName: string;
  isPending: boolean;
  errorMessage: string;
}

const DeleteCategoryConfirmation = ({
  onConfirm,
  onCancel,
  categoryName,
  isPending,
  errorMessage,
}: DeleteCategoryConfirmationProps) => {
  return (
    <div>
      <p>
        Are you sure you want to delete "{categoryName}"? Its allocation and
        spending data will also be permanently deleted.
      </p>
      {errorMessage && <p>{errorMessage}</p>}
      <button onClick={onConfirm} disabled={isPending} className='bg-blue-400'>
        {isPending ? 'Deleting...' : 'Yes, delete'}
      </button>
      <button onClick={onCancel} className='bg-yellow-500'>
        No
      </button>
    </div>
  );
};

export default DeleteCategoryConfirmation;
