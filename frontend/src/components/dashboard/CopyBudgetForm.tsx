import { useSummary } from '../../hooks/budget/useSummary';
import type { BudgetItem, NewMonthlyBudget } from '../../types/budget';

interface CopyBudgetFormProps {
  sourceMonth: string;
  showCopyBudget: boolean;
  sourceBudget: NewMonthlyBudget | undefined;
  onCopy: (budgetId: number, month: string) => void;
  yearMonth: string;
  onSourceMonthChange: (value: string) => void;
  availableBudgets: BudgetItem[];
  onCancel: () => void;
  isCopyPending: boolean;
}

const CopyBudgetForm = ({
  sourceMonth,
  showCopyBudget,
  sourceBudget,
  onCopy,
  yearMonth,
  onSourceMonthChange,
  availableBudgets,
  onCancel,
  isCopyPending,
}: CopyBudgetFormProps) => {
  const {
    data: sourceSummary,
    isLoading: isSourceSummaryLoading,
    error: sourceSummaryError,
  } = useSummary({ month: sourceMonth }, showCopyBudget && sourceMonth !== '');
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!sourceBudget) return;
          onCopy(sourceBudget.id, yearMonth);
        }}
      >
        {availableBudgets.length === 0 ? (
          <p>
            No existing budgets available to copy. Please create a budget first
          </p>
        ) : (
          <>
            <select
              name='month'
              id='month'
              value={sourceMonth}
              onChange={(e) => onSourceMonthChange(e.target.value)}
            >
              <option value=''>--Select a month to copy--</option>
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

            {!sourceMonth ? (
              <p>Please select a month to preview</p>
            ) : (
              <div>
                <h2>-- Budget Preview --</h2>
                {isSourceSummaryLoading ? (
                  <p>Loading preview...</p>
                ) : sourceSummaryError ? (
                  <p>Failed to load budget preview.</p>
                ) : (
                  <>
                    <p>
                      Total budget: <span>{sourceSummary?.totalBudget}</span>
                    </p>
                    <div>
                      <p>Category Allocations</p>
                      {sourceSummary?.categorySummaries.length === 0 ? (
                        <p>No categories allocated yet.</p>
                      ) : (
                        <ul>
                          {sourceSummary?.categorySummaries.map((category) => (
                            <li key={category.categoryName}>
                              <p>
                                {category.categoryName}: {category.amount}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <p>
                      Planned savings:{' '}
                      <span>{sourceSummary?.plannedSavings}</span>
                    </p>
                  </>
                )}
              </div>
            )}
          </>
        )}

        <button type='button' onClick={onCancel}>
          Cancel
        </button>
        {availableBudgets.length !== 0 && (
          <button
            type='submit'
            className='bg-pink-300'
            disabled={!sourceBudget || isCopyPending}
          >
            {isCopyPending ? 'Copying...' : 'Copy'}
          </button>
        )}
      </form>
    </div>
  );
};

export default CopyBudgetForm;
