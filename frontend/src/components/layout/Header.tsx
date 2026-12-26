import { ChevronLeft, ChevronRight, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/theme/useTheme';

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
  const { theme, toggleTheme } = useTheme();
  return (
    <header className='sticky top-0 flex h-18 items-center justify-between border-b border-border bg-surface px-8'>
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
      <button
        onClick={toggleTheme}
        className='rounded-lg p-2 text-text-muted transition-colors hover:bg-primary-soft hover:text-primary'
        aria-label={
          theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
        }
      >
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </button>
    </header>
  );
};

export default Header;
