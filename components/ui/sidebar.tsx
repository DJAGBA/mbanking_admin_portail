'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  DollarSign,
  Zap,
  Building2,
  Key,
  ChevronDown,
} from 'lucide-react';
import { useSidebar } from '@/lib/sidebar-context';

interface MenuItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size: number }>;
  submenu?: MenuItem[];
}

const menuItems: MenuItem[] = [
  { label: 'Tableau de bord', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Utilisateurs', href: '/users', icon: Users },
  { label: 'Plans tarifaires', href: '/plans', icon: DollarSign },
  {
    label: 'Limites de taux',
    href: '/rate-limits',
    icon: Zap,
    submenu: [
      { label: 'Par Plans', href: '/rate-limits/plans', icon: DollarSign },
      { label: 'Par URLs', href: '/rate-limits/urls', icon: Zap },
    ],
  },
  { label: 'Banques partenaires', href: '/banks', icon: Building2 },
  { label: 'Tokens & Révocation', href: '/tokens', icon: Key },
];

// ========== SOUS-COMPOSANTS ==========

function MenuItemButton({
  item,
  active,
  isExpanded,
  isCollapsed,
  onToggle,
}: {
  item: MenuItem;
  active: boolean;
  isExpanded: boolean;
  isCollapsed: boolean;
  onToggle: () => void;
}) {
  const Icon = item.icon;

  return (
    <button
      onClick={onToggle}
      title={isCollapsed ? item.label : undefined}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        isExpanded || active
          ? 'bg-blue-900 text-white font-semibold'
          : 'text-blue-900 hover:bg-blue-900 hover:text-white'
      }`}
    >
      <Icon size={20} />
      {!isCollapsed && (
        <>
          <span className="flex-1 text-left overflow-hidden">{item.label}</span>
          <ChevronDown
            size={18}
            className={`shrink-0 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
          />
        </>
      )}
    </button>
  );
}

function MenuItemLink({
  item,
  active,
  isCollapsed,
}: {
  item: MenuItem;
  active: boolean;
  isCollapsed: boolean;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      title={isCollapsed ? item.label : undefined}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        active
          ? 'bg-blue-900 text-white font-semibold'
          : 'text-blue-900 hover:bg-blue-900 hover:text-white'
      }`}
    >
      <Icon size={20} />
      {!isCollapsed && <span>{item.label}</span>}
    </Link>
  );
}

function SubmenuItem({
  item,
  isExpanded,
  pathname,
  isCollapsed,
}: {
  item: MenuItem;
  isExpanded: boolean;
  pathname: string;
  isCollapsed: boolean;
}) {
  if (!isExpanded || isCollapsed || !item.submenu) return null;

  const isSubActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');

  return (
    <ul className="mt-2 ml-6 space-y-1 border-l-2 border-blue-900 pl-3">
      {item.submenu.map((subitem) => {
        const SubIcon = subitem.icon;
        const subActive = isSubActive(subitem.href);

        return (
          <li key={subitem.label}>
            <Link
              href={subitem.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                subActive
                  ? 'bg-blue-900 text-white font-semibold'
                  : 'text-blue-900 hover:bg-blue-900 hover:text-white'
              }`}
            >
              <SubIcon size={16} />
              <span>{subitem.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// ========== COMPOSANT PRINCIPAL ==========

export default function Sidebar() {
  const pathname = usePathname();
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const { isCollapsed, isHydrated } = useSidebar();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');

  const toggleSubmenu = (label: string) => {
    setExpandedMenu((prev) => (prev === label ? null : label));
  };

  const displayCollapsed = isHydrated ? isCollapsed : false;

  return (
    <aside
      className={`border-r flex flex-col h-screen fixed left-0 top-0 z-50 transition-all duration-300 ease-in-out bg-[#FAE251] border-[#E6D941] ${
        displayCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="px-6 py-8 border-b border-[#E6D941] flex items-center justify-center">
        <Image
          src="/YAS3.png"
          alt="YAS Bank Logo"
          width={50}
          height={50}
          className="object-contain"
          priority
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const active = isActive(item.href);
          const hasSubmenu = item.submenu && item.submenu.length > 0;
          const isExpanded = expandedMenu === item.label;

          return (
            <div key={item.label}>
              {hasSubmenu ? (
                <MenuItemButton
                  item={item}
                  active={active}
                  isExpanded={isExpanded}
                  isCollapsed={displayCollapsed}
                  onToggle={() => {
                    if (!displayCollapsed) toggleSubmenu(item.label);
                  }}
                />
              ) : (
                <MenuItemLink
                  item={item}
                  active={active}
                  isCollapsed={displayCollapsed}
                />
              )}

              <SubmenuItem
                item={item}
                isExpanded={isExpanded}
                pathname={pathname}
                isCollapsed={displayCollapsed}
              />
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-[#E6D941] text-xs text-gray-600 text-center">
        {!displayCollapsed && '© Mbanking-admin 2026'}
      </div>
    </aside>
  );
}