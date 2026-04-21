'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { LogOut, UserCircle, Menu, ChevronLeft, ChevronRight } from 'lucide-react';
import { removeToken } from '@/lib/tokenUtils';
import { useSidebar } from '@/lib/sidebar-context';

function Navbar() {
  const router = useRouter();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { isCollapsed, setIsCollapsed } = useSidebar();

  const handleLogout = () => {
    removeToken();
    router.push('/login');
  };

  return (
    <nav className="text-white px-6 py-4 flex justify-between items-center border-b" style={{ backgroundColor: '#1e3a8a', borderColor: '#1e3a8a' }}>
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="p-2 hover:bg-blue-800 rounded-lg transition-colors duration-200"
        title={isCollapsed ? 'Agrandir le sidebar' : 'Réduire le sidebar'}
      >
        {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
      </button>

      <div className="flex items-center gap-4">
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-primary hover:bg-gray-100 transition"
          >
            <UserCircle size={20} className="text-gray-800" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 bg-white text-gray-800 rounded-lg shadow-lg z-50 min-w-48">
              <Link
                href="/profile"
                className="flex items-center gap-2 px-4 py-3 hover:bg-gray-100 rounded-t-lg border-b border-gray-200"
              >
                <UserCircle size={18} />
                <span>Voir mon profil</span>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-3 text-red-600 hover:bg-gray-100 rounded-b-lg"
              >
                <LogOut size={18} />
                <span>Déconnexion</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;