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
      <button onClick={onPrevious} className='bg-gray-200'>
        Previous Month
      </button>
      <button onClick={onNext} className='bg-gray-200'>
        Next Month
      </button>
    </>
  );
};

export default MonthNavigation;
