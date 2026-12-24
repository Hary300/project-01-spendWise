import type { ReactNode } from 'react';
import Header from './Header';
import SideBar from './SideBar';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className='flex min-h-screen'>
      <div className='w-62.5 shrink-0'>
        <SideBar />
      </div>
      <div className='flex-1 bg-background'>
        <Header />
        <main className='p-8'>{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;
