'use client';

import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';

interface SidebarContextType {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  isHydrated: boolean;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarProvider({ children }: { readonly children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Restaurer la préférence après hydratation
  useEffect(() => {
    try {
      const saved = localStorage.getItem('sidebar-collapsed');
      if (saved !== null) {
        setIsCollapsed(JSON.parse(saved));
      }
    } catch {
      // Valeur corrompue, on garde la valeur par défaut
      localStorage.removeItem('sidebar-collapsed');
    }
    setIsHydrated(true);
  }, []);

  const handleSetCollapsed = useCallback((collapsed: boolean) => {
    setIsCollapsed(collapsed);
    try {
      localStorage.setItem('sidebar-collapsed', JSON.stringify(collapsed));
    } catch {
      // localStorage plein ou indisponible
    }
  }, []);

  const value = useMemo(
    () => ({ isCollapsed, setIsCollapsed: handleSetCollapsed, isHydrated }),
    [isCollapsed, isHydrated, handleSetCollapsed]
  );

  return (
    <SidebarContext.Provider value={value}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar(): SidebarContextType {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error('useSidebar doit être utilisé dans un SidebarProvider');
  }
  return context;
}