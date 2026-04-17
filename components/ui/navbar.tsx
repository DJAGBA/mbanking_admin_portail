'use client';

import { useRouter } from 'next/navigation';
import { Button } from './button';
import { Bell, LogOut } from 'lucide-react';

function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <nav className="bg-primary text-white px-6 py-4 flex justify-between items-center border-b border-blue-600">
      {/* Left side - Title */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </div>

      {/* Right side - User & Logout */}
      <div className="flex items-center gap-6">
        {/* Notifications */}
        <button className="relative hover:opacity-80 transition">
          <Bell size={24} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">3</span>
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-blue-400"></div>

        {/* User info */}
        <div className="text-right">
          <p className="text-sm font-medium">John Doe</p>
          <p className="text-xs opacity-75">Administrator</p>
        </div>

        {/* User avatar */}
        <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center font-bold text-white">
          JD
        </div>

        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 hover:opacity-80 transition text-sm"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;