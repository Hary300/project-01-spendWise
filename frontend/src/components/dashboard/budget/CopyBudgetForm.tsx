import { useSummary } from '../../../hooks/budget/useSummary';
import type { BudgetItem, NewMonthlyBudget } from '../../../types/budget';
import { formatCurrency } from '../../../utils/formatCurrency';

interface CopyBudgetFormProps {
  sourceMonth: string;
  sourceBudget: NewMonthlyBudget | undefined;
  onCopy: (budgetId: number, month: string) => void;
  yearMonth: string;
  onSourceMonthChange: (value: string) => void;
  availableBudgets: BudgetItem[];
  onCancel: () => void;
  isCopyPending: boolean;
  currency: string;
}

const CopyBudgetForm = ({
  sourceMonth,
  sourceBudget,
  onCopy,
  yearMonth,
  onSourceMonthChange,
  availableBudgets,
  onCancel,
  isCopyPending,
  currency,
}: CopyBudgetFormProps) => {
  const {
    data: sourceSummary,
    isLoading: isSourceSummaryLoading,
    error: sourceSummaryError,
  } = useSummary({ month: sourceMonth }, sourceMonth !== '');

  return (
    <div className='flex w-full flex-col gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xl'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-text-primary'>
          Copy Monthly Budget
        </h2>
        <p className='text-sm text-text-muted'>
          Copy the budget structure from another month
        </p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!sourceBudget) return;
          onCopy(sourceBudget.id, yearMonth);
        }}
        className='flex flex-col gap-5'
      >
        {availableBudgets.length === 0 ? (
          <p className='rounded-lg bg-background px-4 py-3 text-sm text-text-muted'>
            No existing budgets are available to copy. Please create a budget
            first.
          </p>
        ) : (
          <>
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='month'
                className='text-sm font-medium text-text-primary'
              >
                Source Month
              </label>
              <select
                name='month'
                id='month'
                value={sourceMonth}
                onChange={(e) => onSourceMonthChange(e.target.value)}
                className='w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none transition-colors focus:border-primary'
              >
                <option value=''>Select a month to copy</option>
                {availableBudgets.map((budget) => {
                  const [year, month] = budget.month.split('-');
                  const yearMonth = `${year}-${month}`;

                  const numericYear = Number(year);
                  const numericMonth = Number(month);

                  const date = new Date(
                    Date.UTC(numericYear, numericMonth - 1, 1)
                  );
                  const formattedYearMonth = new Intl.DateTimeFormat('en-US', {
                    timeZone: 'UTC',
                    year: 'numeric',
                    month: 'long',
                  }).format(date);
                  return (
                    <option key={budget.id} value={yearMonth}>
                      {formattedYearMonth}
                    </option>
                  );
                })}
              </select>
            </div>

            {!sourceMonth ? (
              <p className='text-sm text-text-muted'>
                Please select a month to preview.
              </p>
            ) : (
              <div className='flex flex-col gap-4 rounded-xl border border-border bg-background p-4'>
                <h2 className='text-base font-semibold text-text-primary'>
                  Budget Preview
                </h2>
                {isSourceSummaryLoading ? (
                  <p className='text-sm text-text-muted'>Loading preview...</p>
                ) : sourceSummaryError ? (
                  <p className='text-sm text-red-500'>
                    Failed to load budget preview.
                  </p>
                ) : (
                  <>
                    <p className='flex justify-between text-sm'>
                      <span className='text-text-muted'>Total Budget</span>
                      <span className='font-semibold text-text-primary'>
                        {formatCurrency(
                          sourceSummary?.totalBudget ?? 0,
                          currency
                        )}
                      </span>
                    </p>
                    <div className='flex flex-col gap-2'>
                      <h3 className='text-sm font-semibold text-text-primary'>
                        Category Allocations
                      </h3>
                      {sourceSummary?.categorySummaries.length === 0 ? (
                        <p className='text-sm text-text-muted'>
                          No categories allocated yet.
                        </p>
                      ) : (
                        <ul className='flex flex-col gap-2'>
                          {sourceSummary?.categorySummaries.map((category) => (
                            <li
                              key={category.id}
                              className='flex justify-between text-sm'
                            >
                              <p className='text-text-muted'>
                                {category.categoryName}
                              </p>
                              <p className='font-medium text-text-primary'>
                                {formatCurrency(category.amount, currency)}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <p className='flex justify-between border-t border-border pt-3 text-sm'>
                      <span className='text-text-muted'>Planned Savings</span>
                      <span className='font-semibold text-text-primary'>
                        {formatCurrency(
                          sourceSummary?.plannedSavings ?? 0,
                          currency
                        )}
                      </span>
                    </p>
                  </>
                )}
              </div>
            )}
          </>
        )}

        <div className='flex justify-end gap-3'>
          <button
            type='button'
            onClick={onCancel}
            className='rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-background'
          >
            Cancel
          </button>
          {availableBudgets.length !== 0 && (
            <button
              type='submit'
              className='rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50'
              disabled={!sourceBudget || isCopyPending}
            >
              {isCopyPending ? 'Copying...' : 'Copy'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CopyBudgetForm;
