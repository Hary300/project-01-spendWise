import { useState } from 'react';

const getCurrentYearMonth = (): string => {
  const today = new Date();
  const year = today.getFullYear();
  const month = (today.getMonth() + 1).toString().padStart(2, '0');
  return `${year}-${month}`;
};

export const useDashboardMonth = () => {
  const [yearMonth, setYearMonth] = useState(getCurrentYearMonth);

  const changeMonth = (offset: number) => {
    const [year, month] = yearMonth.split('-').map((el) => Number(el));
    const date = new Date(Date.UTC(year, month - 1 + offset, 1));

    const changedYear = date.getUTCFullYear();
    const changedMonth = date.getUTCMonth();

    setYearMonth(`${changedYear}-${changedMonth}`);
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

  return { yearMonth, setYearMonth };
};
