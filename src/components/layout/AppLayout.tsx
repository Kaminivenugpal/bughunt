import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { MobileNav } from './MobileNav';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />
      <main className="md:ml-sidebar-width pt-16 pb-20 md:pb-0 min-h-screen">
        <Outlet />
      </main>
      <MobileNav />
    </div>
  );
}
