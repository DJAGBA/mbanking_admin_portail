'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Singleton QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes
      retry: 1,
    },
  },
});

export function ThemeProvider({ children }: { readonly children: ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Récupérer la préférence sauvegardée
    const isBrowser = typeof globalThis !== 'undefined';
    const savedTheme = isBrowser ? globalThis.localStorage?.getItem('theme') : null;
    const prefersDark = isBrowser && globalThis.matchMedia ? globalThis.matchMedia('(prefers-color-scheme: dark)').matches : false;
    const isDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    
    setIsDarkMode(isDark);
    if (isDark && isBrowser) {
      globalThis.document?.documentElement.classList.add('dark');
    } else if (isBrowser) {
      globalThis.document?.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    
    if (typeof globalThis !== 'undefined') {
      const doc = globalThis.document?.documentElement;
      const storage = globalThis.localStorage;
      if (newDarkMode) {
        doc?.classList.add('dark');
        storage?.setItem('theme', 'dark');
      } else {
        doc?.classList.remove('dark');
        storage?.setItem('theme', 'light');
      }
    }
  };

  const contextValue = useMemo(() => ({ isDarkMode, toggleTheme }), [isDarkMode]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

export function QueryProvider({ children }: { readonly children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    return {
      isDarkMode: false,
      toggleTheme: () => {},
    };
  }
  return context;
}
