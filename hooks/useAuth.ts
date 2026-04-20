'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export const useAuth = () => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // Vérifier le token au montage du composant
    const storedToken = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    setToken(storedToken);
    setIsAuthenticated(!!storedToken);
  }, []);

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
    setToken(null);
    setIsAuthenticated(false);
    router.push('/login');
  };

  const setAuthToken = (newToken: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', newToken);
    }
    setToken(newToken);
    setIsAuthenticated(true);
  };

  return { 
    logout, 
    isAuthenticated,
    token,
    setAuthToken
  };
};
