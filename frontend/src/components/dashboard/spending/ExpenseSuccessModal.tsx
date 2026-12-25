import { CheckCircle2 } from 'lucide-react';
import type { AddExpense } from '../../../types/spending';

interface ExpenseSuccessModalProps {
  expense: AddExpense;
  categoryName: string;
  previousSpent: number;
  isUndoPending: boolean;
  errorMessage: string;
  onOkay: () => void;
  onUndo: () => void;
}
const ExpenseSuccessModal = ({
  expense,
  categoryName,
  previousSpent,
  isUndoPending,
  errorMessage,
  onOkay,
  onUndo,
}: ExpenseSuccessModalProps) => {
  const currencyFormatter = Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  });
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4'>
      <div className='flex w-full max-w-md flex-col gap-6 rounded-2xl bg-surface p-6 shadow-xl'>
        <div className='flex flex-col gap-3 items-center text-center'>
          <div className='flex h-14 w-14 items-center justify-center rounded-full bg-success/10'>
            <CheckCircle2 className='h-8 w-8 text-success' />
          </div>
          <h2 className='text-xl font-semibold text-text-primary'>
            Expense Added!
          </h2>
          <p className='mt-1 text-sm text-text-muted'>
            Your expense has been recorded successfully
          </p>
        </div>

        <div className='text-center'>
          <p className='text-3xl font-bold text-text-primary'>
            {currencyFormatter.format(Number(expense.amount))}
          </p>
        </div>

        <div className='flex flex-col gap-3 rounded-xl bg-background p-4'>
          <div className='flex items-center justify-between'>
            <span className='text-sm text-text-muted'>Category</span>
            <span className='font-medium text-text-primary'>
              {categoryName}
            </span>
          </div>

          <div className='flex items-center justify-between'>
            <span className='text-sm text-text-muted'>Date</span>
            <span className='font-medium text-text-primary'>
              {expense.spending_date}
            </span>
          </div>

          <div className='flex items-center justify-between'>
            <span className='text-sm text-text-muted'>Previous Spent</span>
            <span className='text-sm font-medium text-text-primary'>
              {currencyFormatter.format(previousSpent)}
            </span>
          </div>

          <div className='flex items-center justify-between border-t border-border pt-3'>
            <span className='text-sm font-semibold text-text-primary'>
              Updated {categoryName} Spent
            </span>
            <span className='text-sm font-bold text-primary'>
              {currencyFormatter.format(previousSpent + Number(expense.amount))}
            </span>
          </div>
        </div>

        {errorMessage && (
          <p className='rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500'>
            {errorMessage}
          </p>
        )}

        <div className='flex gap-3'>
          <button
            type='button'
            onClick={onUndo}
            className='flex-1 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-background disabled:opacity-50 disabled:cursor-not-allowed'
            disabled={isUndoPending}
          >
            {isUndoPending ? 'Undoing...' : 'Undo'}
          </button>
          <button
            type='button'
            onClick={onOkay}
            className='flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/90'
          >
            Okay
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseSuccessModal;
