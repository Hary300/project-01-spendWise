import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/theme/useTheme';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type='button'
      onClick={toggleTheme}
      className='rounded-lg p-2 text-text-muted transition-colors hover:bg-primary-soft hover:text-primary'
      aria-label={
        theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
      }
    >
      {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );
};

export default ThemeToggle;
