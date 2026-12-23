import { useSummary } from '../../../hooks/budget/useSummary';
import type { BudgetItem, NewMonthlyBudget } from '../../../types/budget';

interface CopyBudgetFormProps {
  sourceMonth: string;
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
  } = useSummary({ month: sourceMonth }, sourceMonth !== '');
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
            No existing budgets are available to copy. Please create a budget
            first.
          </p>
        ) : (
          <>
            <select
              name='month'
              id='month'
              value={sourceMonth}
              onChange={(e) => onSourceMonthChange(e.target.value)}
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

            {!sourceMonth ? (
              <p>Please select a month to preview.</p>
            ) : (
              <div>
                <h2>Budget Preview</h2>
                {isSourceSummaryLoading ? (
                  <p>Loading preview...</p>
                ) : sourceSummaryError ? (
                  <p>Failed to load budget preview.</p>
                ) : (
                  <>
                    <p>
                      Total Budget: <span>{sourceSummary?.totalBudget}</span>
                    </p>
                    <div>
                      <h3>Category allocations</h3>
                      {sourceSummary?.categorySummaries.length === 0 ? (
                        <p>No categories allocated yet.</p>
                      ) : (
                        <ul>
                          {sourceSummary?.categorySummaries.map((category) => (
                            <li key={category.id}>
                              <p>
                                {category.categoryName}: {category.amount}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <p>
                      Planned Savings:{' '}
                      <span>{sourceSummary?.plannedSavings}</span>
                    </p>
                  </>
                )}
              </div>
            )}
          </>
        )}

        <button type='button' onClick={onCancel} className='bg-gray-200'>
          Cancel
        </button>
        {availableBudgets.length !== 0 && (
          <button
            type='submit'
            className='bg-blue-500'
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
