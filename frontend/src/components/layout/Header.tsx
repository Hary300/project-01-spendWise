import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import ThemeToggle from '../ThemeToggle';

interface HeaderProps {
  formattedMonth: string;
  goToNextMonth: () => void;
  goToPreviousMonth: () => void;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}
const Header = ({
  formattedMonth,
  goToNextMonth,
  goToPreviousMonth,
  isSidebarOpen,
  onToggleSidebar,
}: HeaderProps) => {
  return (
    <header className='sticky top-0 flex h-18 items-center justify-between border-b border-border bg-surface px-4 md:px-6 lg:px-8'>
      <button
        type='button'
        aria-label={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
        aria-expanded={isSidebarOpen}
        onClick={onToggleSidebar}
        className='rounded-lg p-2 text-text-muted hover:bg-primary-soft hover:text-primary md:hidden'
      >
        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <div className='flex w-60 shrink-0 items-center justify-between'>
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
      <ThemeToggle />
    </header>
  );
};

export default Header;
