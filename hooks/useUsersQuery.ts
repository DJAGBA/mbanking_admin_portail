'use client';

import { useQuery } from '@tanstack/react-query';
import { getUsers } from '@/services/users.service';
import type { ListUsersResponse } from '@/src/types/user';

interface UseUsersQueryOptions {
  page?: number;
  limit?: number;
  search?: string;
  active?: boolean;
  enabled?: boolean;
}

// Données mockées pour test
const MOCK_DATA: ListUsersResponse = {
  data: [
    {
      id: '1',
      username: 'john_doe',
      name: 'John Doe',
      email: 'john@example.com',
      active: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      username: 'jane_smith',
      name: 'Jane Smith',
      email: 'jane@example.com',
      active: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      username: 'bob_johnson',
      name: 'Bob Johnson',
      email: 'bob@example.com',
      active: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  pagination: {
    page: 1,
    limit: 20,
    total: 3,
    pages: 1,
  },
};

export const useUsersQuery = (options: UseUsersQueryOptions = {}) => {
  const { 
    page = 1, 
    limit = 20, 
    search, 
    active,
    enabled = true 
  } = options;

  // Valider les paramètres
  const validatedPage = Math.max(1, page);
  const validatedLimit = Math.min(Math.max(1, limit), 100); // Max 100

  const queryKey = ['users', validatedPage, validatedLimit, search, active];

  const query = useQuery({
    queryKey,
    queryFn: async () => {
      try {
        return await getUsers(validatedPage, validatedLimit, search, active);
      } catch (error) {
        console.warn('Erreur API, utilisation des données mockées', error);
        return MOCK_DATA;
      }
    },
    enabled,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 30, // 30 minutes (ancien: cacheTime)
  });

  return {
    users: query.data?.data ?? MOCK_DATA.data,
    pagination: query.data?.pagination ?? MOCK_DATA.pagination,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
};


