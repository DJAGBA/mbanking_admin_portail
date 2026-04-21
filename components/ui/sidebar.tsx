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

interface MenuItemButtonProps {
  readonly item: MenuItem;
  readonly active: boolean;
  readonly isExpanded: boolean;
  readonly isCollapsed: boolean;
  readonly onToggle: () => void;
}

interface MenuItemLinkProps {
  readonly item: MenuItem;
  readonly active: boolean;
  readonly isCollapsed: boolean;
}

const MenuItemButton = ({ item, active, isExpanded, isCollapsed, onToggle }: MenuItemButtonProps) => {
  const Icon = item.icon;
  const bgColor = isExpanded || active ? '#1e3a8a' : 'transparent';

  return (
    <button
      onClick={onToggle}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        isExpanded || active ? 'text-white font-semibold' : 'text-blue-900 hover:text-white'
      }`}
      style={{ backgroundColor: bgColor }}
      onMouseEnter={(e) => {
        if (!isExpanded && !active) {
          e.currentTarget.style.backgroundColor = '#1e3a8a';
        }
      }}
      onMouseLeave={(e) => {
        if (!isExpanded && !active) {
          e.currentTarget.style.backgroundColor = 'transparent';
        }
      }}
      title={isCollapsed && typeof window !== 'undefined' ? item.label : ''}
    >
      <Icon size={20} />
      {!isCollapsed && (
        <>
          <span className="flex-1 text-left overflow-hidden transition-opacity duration-200">{item.label}</span>
          <ChevronDown size={18} className={`shrink-0 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
        </>
      )}
    </button>
  );
};

const MenuItemLink = ({ item, active, isCollapsed }: MenuItemLinkProps) => {
  const Icon = item.icon;
  const bgColor = active ? '#1e3a8a' : 'transparent';

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        active ? 'text-white font-semibold' : 'text-blue-900 hover:text-white'
      }`}
      style={{ backgroundColor: bgColor }}
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.backgroundColor = '#1e3a8a';
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.backgroundColor = 'transparent';
        }
      }}
      title={isCollapsed && typeof window !== 'undefined' ? item.label : ''}
    >
      <Icon size={20} />
      {!isCollapsed && <span className="overflow-hidden transition-opacity duration-200">{item.label}</span>}
    </Link>
  );
};

interface SubmenuProps {
  readonly item: MenuItem;
  readonly isExpanded: boolean;
  readonly isActive: (href: string) => boolean;
  readonly isCollapsed: boolean;
}

const Submenu = ({ item, isExpanded, isActive, isCollapsed }: SubmenuProps) => {
  if (!isExpanded || isCollapsed || !item.submenu) {
    return null;
  }

  return (
    <ul className="mt-2 ml-6 space-y-1 border-l-2 pl-3" style={{ borderColor: '#1e3a8a' }}>
      {item.submenu.map((subitem) => {
        const SubIcon = subitem.icon;
        const subActive = isActive(subitem.href);
        const bgColor = subActive ? '#1e3a8a' : 'transparent';

        return (
          <li key={subitem.label}>
            <Link
              href={subitem.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition ${
                subActive ? 'text-white font-semibold' : 'text-blue-900 hover:text-white'
              }`}
              style={{ backgroundColor: bgColor }}
              onMouseEnter={(e) => {
                if (!subActive) {
                  e.currentTarget.style.backgroundColor = '#1e3a8a';
                }
              }}
              onMouseLeave={(e) => {
                if (!subActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <SubIcon size={16} />
              <span>{subitem.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default function Sidebar() {
  const pathname = usePathname();
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const { isCollapsed, isHydrated } = useSidebar();

  // Menu items with French translations
  const menuItems: MenuItem[] = [
    {
      label: 'Tableau de bord',
      href: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      label: 'Utilisateurs',
      href: '/users',
      icon: Users,
    },
    {
      label: 'Plans tarifaires',
      href: '/plans',
      icon: DollarSign,
    },
    {
      label: 'Limites de taux',
      href: '/rate-limits',
      icon: Zap,
      submenu: [
        {
          label: 'Par Plans',
          href: '/rate-limits/plans',
          icon: DollarSign,
        },
        {
          label: 'Par URLs',
          href: '/rate-limits/urls',
          icon: Zap,
        },
      ],
    },
    {
      label: 'Banques partenaires',
      href: '/banks',
      icon: Building2,
    },
    {
      label: 'Tokens & Révocation',
      href: '/tokens',
      icon: Key,
    },
  ];

  // Check if a route is active
  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  // Toggle submenu visibility
  const toggleSubmenu = (label: string) => {
    setExpandedMenu(expandedMenu === label ? null : label);
  };

  return (
    <aside
      className={`border-r flex flex-col h-full fixed left-0 top-0 z-50 transition-all duration-300 ease-in-out ${
        isHydrated && isCollapsed ? 'w-20' : 'w-64'
      }`}
      style={{ backgroundColor: '#FAE251', borderColor: '#E6D941' }}
    >
      {/* Logo Section */}
      <div className="px-6 py-8 border-b flex items-center justify-center" style={{ borderColor: '#E6D941' }}>
        <Image
          src="/YAS3.png"
          alt="YAS Bank Logo"
          width={50}
          height={50}
          className="object-contain"
        />
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const active = isActive(item.href);
          const hasSubmenu = item.submenu && item.submenu.length > 0;
          const isExpanded = expandedMenu === item.label;
          // Use isCollapsed only after hydration
          const displayCollapsed = isHydrated ? isCollapsed : false;

          return (
            <div key={item.label}>
              {hasSubmenu ? (
                <MenuItemButton
                  item={item}
                  active={active}
                  isExpanded={isExpanded}
                  isCollapsed={displayCollapsed}
                  onToggle={() => {
                    if (!displayCollapsed) {
                      toggleSubmenu(item.label);
                    }
                  }}
                />
              ) : (
                <MenuItemLink item={item} active={active} isCollapsed={displayCollapsed} />
              )}

              <Submenu item={item} isExpanded={isExpanded} isActive={isActive} isCollapsed={displayCollapsed} />
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t text-xs text-gray-600 text-center" style={{ borderColor: '#E6D941' }} />
    </aside>
  );
}