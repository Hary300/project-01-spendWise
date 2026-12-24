import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeaderProps {
  formattedMonth: string;
  goToNextMonth: () => void;
  goToPreviousMonth: () => void;
}
const Header = ({
  formattedMonth,
  goToNextMonth,
  goToPreviousMonth,
}: HeaderProps) => {
  return (
    <header className='flex h-18 items-center justify-between px-8 bg-surface border-b border-border'>
      <div className='flex w-50 items-center justify-between'>
        <div className='w-44'>
          <h2 className='text-lg font-semibold text-text-primary'>
            {formattedMonth}
          </h2>
        </div>
        <div className='flex items-center gap-1'>
          <button
            aria-label='Previous month'
            onClick={goToPreviousMonth}
            className='rounded-lg p-2 text-text-muted transition-colors hover:bg-primary-soft hover:text-primary'
          >
            <ChevronLeft size={20} />
          </button>
          <button
            aria-label='Next month'
            onClick={goToNextMonth}
            className='rounded-lg p-2 text-text-muted transition-colors hover:bg-primary-soft hover:text-primary'
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
