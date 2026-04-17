'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Cog, Package } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Users', href: '/users', icon: Users },
    { label: 'Settings', href: '/settings', icon: Cog },
    { label: 'Products', href: '/products', icon: Package },
  ];

  return (
    <aside className="w-64 border-r flex flex-col h-full fixed left-0 top-0 z-50" style={{ backgroundColor: '#FAE251', borderColor: '#E6D941' }}>
      {/* Logo */}
      <div className="px-6 py-8">
        <h2 className="text-xl font-bold text-gray-800">YAS Bank</h2>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname.includes(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? 'bg-primary text-white font-semibold'
                  : 'text-gray-700 hover:bg-yellow-100'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t text-xs text-gray-500" style={{ borderColor: '#E6D941' }}>
        <p>© 2026</p>
      </div>
    </aside>
  );
}