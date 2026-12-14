import { useNavigate } from 'react-router';
import { useAuth } from '../context/auth/useAuth';
import { useSummary } from '../hooks/budget/useSummary';
import { isAxiosError } from 'axios';
import { useState, type SubmitEventHandler } from 'react';
import { useCreateBudget } from '../hooks/budget/useCreateBudget';
import { useQueryClient } from '@tanstack/react-query';
import { useAllBudgets } from '../hooks/budget/useAllBudgets';

const DashboardPage = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = (today.getMonth() + 1).toString().padStart(2, '0');

  const navigate = useNavigate();

  const [yearMonth, setYearMonth] = useState(`${year}-${month}`);
  const { logout } = useAuth();

  const [showCreateBudget, setShowCreateBudget] = useState(false);
  const [totalBudget, setTotalBudget] = useState('');
  const { mutateAsync, isPending } = useCreateBudget();
  const [errorMessage, setErrorMessage] = useState('');
  const queryClient = useQueryClient();

  const { data: allBudgetsResponse } = useAllBudgets();
  const [showCopyBudget, setShowCopyBudget] = useState(false);

  const base = new Date(yearMonth);

  const [sourceMonth, setSourceMonth] = useState('');

  const handleClickLogout = () => {
    logout();
    navigate('/login');
    console.log('logged out');
  };

  const {
    data: dashboardSummary,
    isLoading: isDashboardSummaryLoading,
    error: dashboardSummaryError,
  } = useSummary({ month: yearMonth });
  const {
    data: sourceSummary,
    isLoading: isSourceSummaryLoading,
    error: sourceSummaryError,
  } = useSummary({ month: sourceMonth }, showCopyBudget);

  const handlePreviousMonth = () => {
    const base = new Date(yearMonth);
    const prevMonth = new Date(base.getFullYear(), base.getMonth() - 1);
    const formattedPrevMonth = `${prevMonth.getFullYear()}-${(prevMonth.getMonth() + 1).toString().padStart(2, '0')}`;
    setYearMonth(formattedPrevMonth);
  };

  const handleNextMonth = () => {
    const base = new Date(yearMonth);
    const nextMonth = new Date(base.getFullYear(), base.getMonth() + 1);
    const formattedNextMonth = `${nextMonth.getFullYear()}-${(nextMonth.getMonth() + 1).toString().padStart(2, '0')}`;
    setYearMonth(formattedNextMonth);
  };

  const formattedMonth = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
  }).format(base);

  const handleCreateBudget: SubmitEventHandler<HTMLFormElement> = async (
    event
  ) => {
    event.preventDefault();
    const amount = Number(totalBudget);

    if (totalBudget.trim() === '') {
      setErrorMessage('Please enter your total budget');
      return;
    }
    if (!Number.isFinite(amount)) {
      setErrorMessage('Please enter a valid budget amount.');
      return;
    }

    if (amount <= 0) {
      setErrorMessage('Budget must be greater than 0.');
      return;
    }

    setErrorMessage('');
    try {
      await mutateAsync({
        month: yearMonth,
        totalBudget: amount,
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      setShowCreateBudget(false);
      setTotalBudget('');
    } catch (error) {
      if (isAxiosError<{ message: string }>(error)) {
        setErrorMessage(
          error.response?.data.message ?? 'Failed to create budget.'
        );
      }
    }
  };

  const availableBudgets = allBudgetsResponse?.allBudgets ?? [];
  console.log(availableBudgets);

  return (
    <>
      <h1>Dashboard</h1>
      <p>{formattedMonth}</p>
      <button onClick={handlePreviousMonth} className='bg-yellow-400'>
        Previous Month
      </button>
      <button onClick={handleNextMonth} className='bg-blue-400'>
        Next Month
      </button>
      {isDashboardSummaryLoading ? (
        <p>Loading...</p>
      ) : isAxiosError(dashboardSummaryError) &&
        dashboardSummaryError.response?.status === 404 ? (
        <>
          <p>No Budget Set.</p>
          <button
            onClick={() => setShowCreateBudget(true)}
            className='bg-indigo-300'
          >
            Create Budget
          </button>
          <button
            onClick={() => setShowCopyBudget(true)}
            className='bg-lime-400'
          >
            Copy Existing Budget
          </button>
          {showCreateBudget && (
            <div>
              <form onSubmit={handleCreateBudget}>
                <label>Month</label>
                <p>{formattedMonth}</p>

                {errorMessage && <p>{errorMessage}</p>}

                <label htmlFor='total-budget'>Total Budget: </label>
                <input
                  id='total-budget'
                  type='number'
                  min='0'
                  placeholder='Enter total budget'
                  value={totalBudget}
                  onChange={(e) => setTotalBudget(e.target.value)}
                />
                <button
                  type='button'
                  onClick={() => setShowCreateBudget(false)}
                  className='bg-gray-300'
                >
                  Cancel
                </button>
                <button type='submit' className='bg-green-400'>
                  {isPending ? 'Creating...' : 'Create'}
                </button>
              </form>
            </div>
          )}
          {showCopyBudget && (
            <div>
              <form>
                <select
                  name='month'
                  id='month'
                  value={sourceMonth}
                  onChange={(e) => setSourceMonth(e.target.value)}
                >
                  <option value=''>--Select a month to copy--</option>
                  {availableBudgets.map((budget) => {
                    const yearMonth = `${budget.month.split('-')[0]}-${budget.month.split('-')[1]}`;

                    const date = new Date(yearMonth);
                    const formattedYearMonth = new Intl.DateTimeFormat(
                      'en-US',
                      {
                        timeZone: 'UTC',
                        year: 'numeric',
                        month: 'long',
                      }
                    ).format(date);
                    return (
                      <option key={budget.id} value={yearMonth}>
                        {formattedYearMonth}
                      </option>
                    );
                  })}
                </select>
                <div>
                  <h2>-- Budget Preview --</h2>
                  {isSourceSummaryLoading ? (
                    <p>Loading preview...</p>
                  ) : (
                    <p>
                      Total budget: <span>{sourceSummary?.totalBudget}</span>
                    </p>
                  )}
                </div>
                <button type='button' onClick={() => setShowCopyBudget(false)}>
                  Cancel
                </button>
              </form>
            </div>
          )}
        </>
      ) : dashboardSummaryError ? (
        <p>Failed to load dashboard.</p>
      ) : (
        <>
          <p>
            Total Budget: <span>{dashboardSummary?.totalBudget}</span>
          </p>
          <p>
            Total Allocated: <span>{dashboardSummary?.totalAllocated}</span>
          </p>
          <p>
            Total Spent: <span>{dashboardSummary?.totalSpent}</span>
          </p>
          <p>
            Planned Savings: <span>{dashboardSummary?.plannedSavings}</span>
          </p>
          <p>
            Remaining Budget: <span>{dashboardSummary?.remainingBudget}</span>
          </p>

          <p>Category</p>
          {dashboardSummary?.categorySummaries.length === 0 ? (
            <p>No categories allocated yet.</p>
          ) : (
            <ul>
              {dashboardSummary?.categorySummaries.map((category) => (
                <li key={category.categoryName}>
                  <p>
                    Category name: <span>{category.categoryName}</span>
                  </p>
                  <p>
                    Amount: <span>{category.amount}</span>
                  </p>
                  <p>
                    Category Spent: <span>{category.categorySpent}</span>
                  </p>
                  <p>
                    Remaining: <span>{category.remaining}</span>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <button onClick={handleClickLogout} className='bg-red-400'>
        Logout
      </button>
    </>
  );
};

export default DashboardPage;
