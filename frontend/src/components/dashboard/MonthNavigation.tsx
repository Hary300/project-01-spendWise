interface MonthNavigationProps {
  formattedMonth: string;
  onPrevious: () => void;
  onNext: () => void;
}

const MonthNavigation = ({
  formattedMonth,
  onNext,
  onPrevious,
}: MonthNavigationProps) => {
  return (
    <>
      <h2>Month</h2>
      <p>{formattedMonth}</p>
      <button onClick={onPrevious} className='bg-yellow-400'>
        Previous Month
      </button>
      <button onClick={onNext} className='bg-blue-400'>
        Next Month
      </button>
    </>
  );
};

export default MonthNavigation;
