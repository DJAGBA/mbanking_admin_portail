'use client';

import Sidebar from '@/components/ui/sidebar';
import Navbar from '@/components/ui/navbar';
import { SidebarProvider, useSidebar } from '@/lib/sidebar-context';

function DashboardContent({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isCollapsed } = useSidebar();

  return (
    <div className="flex h-screen" suppressHydrationWarning>
      <Sidebar />
      <div className={`flex flex-col flex-1 transition-all duration-300 ease-in-out ${
        isCollapsed ? 'ml-20' : 'ml-64'
      }`}>
        <Navbar />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <DashboardContent>{children}</DashboardContent>
    </SidebarProvider>
  );
}