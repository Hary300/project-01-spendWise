import { NavLink } from 'react-router';

const SideBar = () => {
  return (
    <aside className='fixed inset-y-0 left-0 flex flex-col gap-8 w-62.5 border-r border-border bg-surface p-6'>
      <div>
        <h1 className='text-xl font-bold text-primary'>SpendWise</h1>
      </div>
      <nav className=' flex flex-col gap-2'>
        <NavLink
          to='/'
          end
          className={({ isActive }) =>
            isActive
              ? 'flex items-center rounded-lg bg-primary-soft px-3 py-2 font-medium text-primary'
              : 'flex items-center rounded-lg px-3 py-2 text-text-muted transition-colors hover:bg-primary-soft hover:text-primary'
          }
        >
          Dashboard
        </NavLink>
      </nav>
    </aside>
  );
};

export default SideBar;
