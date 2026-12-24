import type { ReactNode } from 'react';
import Header from './Header';
import SideBar from './SideBar';

interface MainLayoutProps {
  children: ReactNode;
  formattedMonth: string;
  goToNextMonth: () => void;
  goToPreviousMonth: () => void;
}

const MainLayout = ({
  children,
  formattedMonth,
  goToNextMonth,
  goToPreviousMonth,
}: MainLayoutProps) => {
  return (
    <div className='flex min-h-screen'>
      <div className='w-62.5 shrink-0'>
        <SideBar />
      </div>
      <div className='flex-1 bg-background'>
        <Header
          formattedMonth={formattedMonth}
          goToNextMonth={goToNextMonth}
          goToPreviousMonth={goToPreviousMonth}
        />
        <main className='p-8'>{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;
