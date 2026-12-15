import { useNavigate } from 'react-router';
import { useAuth } from '../context/auth/useAuth';
import { useSummary } from '../hooks/budget/useSummary';
import { isAxiosError } from 'axios';
import { useState, type SubmitEventHandler } from 'react';
import { useCreateBudget } from '../hooks/budget/useCreateBudget';
import { useQueryClient } from '@tanstack/react-query';
import { useAllBudgets } from '../hooks/budget/useAllBudgets';
import { useCopyBudget } from '../hooks/budget/useCopyBudget';
import MonthNavigation from '../components/dashboard/MonthNavigation';
import BudgetSummary from '../components/dashboard/BudgetSummary';
import CreateBudgetForm from '../components/dashboard/CreateBudgetForm';
import CopyBudgetForm from '../components/dashboard/CopyBudgetForm';

const DashboardPage = () => {
  // 1. Navigation  & Auth
  const navigate = useNavigate();
  const { logout } = useAuth();

  // 2. State UI
  const today = new Date();
  const year = today.getFullYear();
  const month = (today.getMonth() + 1).toString().padStart(2, '0');

  const [yearMonth, setYearMonth] = useState(`${year}-${month}`);
  const [showCreateBudget, setShowCreateBudget] = useState(false);
  const [totalBudget, setTotalBudget] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showCopyBudget, setShowCopyBudget] = useState(false);
  const [sourceMonth, setSourceMonth] = useState('');

  // 3. React Query
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useCreateBudget();
  const { mutateAsync: copyBudgetMutation, isPending: isCopyPending } =
    useCopyBudget();
  const { data: allBudgetsResponse } = useAllBudgets();
  const {
    data: dashboardSummary,
    isLoading: isDashboardSummaryLoading,
    error: dashboardSummaryError,
  } = useSummary({ month: yearMonth });

  // 4. Derived Values
  const availableBudgets = allBudgetsResponse?.allBudgets ?? [];
  const sourceBudget = availableBudgets.find(
    (budget) => budget.month === `${sourceMonth}-01`
  );

  const base = new Date(yearMonth);

  const formattedMonth = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
  }).format(base);

  // 5. Event Handlers
  const handleClickLogout = () => {
    logout();
    navigate('/login');
    console.log('logged out');
  };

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

  const handleCopyBudget = async (budgetId: number, yearMonth: string) => {
    try {
      await copyBudgetMutation({
        params: { budgetId },
        body: { month: yearMonth },
      });
      await queryClient.invalidateQueries({ queryKey: ['summary', yearMonth] });
      await queryClient.invalidateQueries({ queryKey: ['budgets'] });
      setShowCopyBudget(false);
      setSourceMonth('');
    } catch (error) {
      if (isAxiosError(error)) {
        setErrorMessage(
          error.response?.data.message ?? 'Failed to copy budget.'
        );
      }
    }
  };

  return (
    <>
      <h1>Dashboard</h1>
      <MonthNavigation
        formattedMonth={formattedMonth}
        onNext={handleNextMonth}
        onPrevious={handlePreviousMonth}
      />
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
            <CreateBudgetForm
              onSubmit={handleCreateBudget}
              errorMessage={errorMessage}
              totalBudget={totalBudget}
              onTotalBudgetChange={setTotalBudget}
              isPending={isPending}
              onCancel={() => setShowCreateBudget(false)}
            />
          )}
          {showCopyBudget && (
            <CopyBudgetForm
              sourceMonth={sourceMonth}
              sourceBudget={sourceBudget}
              onCopy={handleCopyBudget}
              yearMonth={yearMonth}
              onSourceMonthChange={setSourceMonth}
              availableBudgets={availableBudgets}
              onCancel={() => setShowCopyBudget(false)}
              isCopyPending={isCopyPending}
            />
          )}
        </>
      ) : dashboardSummaryError ? (
        <p>Failed to load dashboard.</p>
      ) : (
        dashboardSummary && (
          <BudgetSummary dashboardSummary={dashboardSummary} />
        )
      )}

      <button onClick={handleClickLogout} className='bg-red-400'>
        Logout
      </button>
    </>
  );
};

export default DashboardPage;
