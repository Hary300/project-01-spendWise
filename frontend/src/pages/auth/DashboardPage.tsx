import { useNavigate } from 'react-router';
import { useAuth } from '../../context/auth/useAuth';
import { useSummary } from '../../hooks/budget/useSumary';
import { isAxiosError } from 'axios';
import { useState } from 'react';

const DashboardPage = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = (today.getMonth() + 1).toString().padStart(2, '0');

  const [yearMonth, setYearMonth] = useState(`${year}-${month}`);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleClickLogout = () => {
    logout();
    navigate('/login');
    console.log('logged out');
  };

  const { data, isLoading, error } = useSummary({ month: yearMonth });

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

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <h1>Dashboard</h1>
      <p>{yearMonth}</p>
      <button onClick={handlePreviousMonth}>Test prev month</button>
      <button onClick={handleNextMonth}>Test next month</button>
      {isAxiosError(error) && error.response?.status === 404 ? (
        <p>No Budget Set.</p>
      ) : error ? (
        <p>Failed to load dashboard.</p>
      ) : (
        <>
          <p>
            Total Budget: <span>{data?.totalBudget}</span>
          </p>
          <p>
            Total Allocated: <span>{data?.totalAllocated}</span>
          </p>
          <p>
            Total Spent: <span>{data?.totalSpent}</span>
          </p>
          <p>
            Planned Savings: <span>{data?.plannedSavings}</span>
          </p>
          <p>
            Remaining Budget: <span>{data?.remainingBudget}</span>
          </p>

          <p>Category</p>
          {data?.categorySummaries.length === 0 ? (
            <p>No categories allocated yet.</p>
          ) : (
            <ul>
              {data?.categorySummaries.map((category) => (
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

      <button onClick={handleClickLogout}>Logout</button>
    </>
  );
};

export default DashboardPage;
