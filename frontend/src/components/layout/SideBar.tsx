import { NavLink, useNavigate } from 'react-router';
import {
  LayoutDashboard,
  UserRound,
  Mail,
  LogOut,
  PiggyBank,
  Settings,
} from 'lucide-react';
import { useAuth } from '../../context/auth/useAuth';
import { useAllBudgets } from '../../hooks/budget/useAllBudgets';
import { formatCurrency } from '../../utils/formatCurrency';
import spendWiseLogo from '../../assets/spendWise.svg';

const SideBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleClickLogout = () => {
    logout();
    navigate('/login');
  };

  const { data: budgetData } = useAllBudgets();

  const totalSavings = budgetData?.totalSavings ?? 0;

  return (
    <aside className='fixed inset-y-0 left-0 flex flex-col gap-8 w-62.5 border-r border-border bg-surface p-6'>
      <div className='flex items-center gap-2'>
        <img src={spendWiseLogo} alt='SpendWise' className='h-9 w-auto' />
        <span className='text-xl font-bold text-primary'>SpendWise</span>
      </div>

      <nav className='flex flex-col gap-2'>
        <NavLink
          to='/'
          end
          className={({ isActive }) =>
            isActive
              ? 'flex items-center gap-3 rounded-lg bg-primary-soft px-3 py-2 font-medium text-primary'
              : 'flex items-center gap-3 rounded-lg px-3 py-2 text-text-muted transition-colors hover:bg-primary-soft hover:text-primary'
          }
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>
        <NavLink
          to='/settings'
          className={({ isActive }) =>
            isActive
              ? 'flex items-center gap-3 rounded-lg bg-primary-soft px-3 py-2 font-medium text-primary'
              : 'flex items-center gap-3 rounded-lg px-3 py-2 text-text-muted transition-colors hover:bg-primary-soft hover:text-primary'
          }
        >
          <Settings size={20} />
          Settings
        </NavLink>
      </nav>

      <div className='flex flex-col gap-3 rounded-xl border border-border bg-background p-4'>
        <div className='flex items-center gap-2'>
          <PiggyBank size={18} className='text-primary' />
          <span className='text-xs font-semibold text-text-primary'>
            Your Savings So Far
          </span>
        </div>

        <div className='flex flex-col gap-1'>
          <p className='text-2xl font-semibold text-green-600'>
            {formatCurrency(totalSavings, user?.currency ?? 'IDR')}
          </p>
          <p className='text-xs text-text-muted'>Across all months</p>
        </div>
      </div>

      <div className='mt-auto border-t border-border pt-4'>
        <div className='flex flex-col gap-2'>
          <div className='flex items-center gap-2'>
            <UserRound size={16} />
            <p className='text-sm font-medium text-text-primary'>
              {user?.username ?? 'User'}
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <Mail size={16} className='text-text-muted' />
            <p className='text-xs text-text-muted'>
              {user?.email ?? 'Email not available'}
            </p>
          </div>
        </div>
        <button
          className='mt-4 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-text-muted transition-colors hover:bg-primary-soft hover:text-primary'
          onClick={handleClickLogout}
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default SideBar;
