import { useState, type ReactNode } from 'react';
import Header from './Header';
import SidebarTest from './SidebarTest';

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
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <div className='flex min-h-screen'>
      {isSidebarOpen && (
        <div
          className='fixed inset-0 z-40 bg-black/50 md:hidden'
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
      <div className='w-0 shrink-0 md:w-62.5'>
        <SidebarTest
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      </div>
      <div className='flex-1 bg-background'>
        <Header
          formattedMonth={formattedMonth}
          goToNextMonth={goToNextMonth}
          goToPreviousMonth={goToPreviousMonth}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />
        <main className='p-4 md:p-6 lg:p-8'>{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;
