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
  useMockOnError?: boolean; // Contrôle explicite
}

const MOCK_DATA: ListUsersResponse = {
  data: [
    {
      id: '1',
      username: 'john_doe',
      name: 'John Doe',
      email: 'john@example.com',
      active: true,
      createdAt: '2024-01-15T10:30:00.000Z',
      updatedAt: '2024-06-20T14:00:00.000Z',
    },
    {
      id: '2',
      username: 'jane_smith',
      name: 'Jane Smith',
      email: 'jane@example.com',
      active: true,
      createdAt: '2024-02-10T08:15:00.000Z',
      updatedAt: '2024-06-18T09:30:00.000Z',
    },
    {
      id: '3',
      username: 'bob_johnson',
      name: 'Bob Johnson',
      email: 'bob@example.com',
      active: false,
      createdAt: '2024-03-05T16:45:00.000Z',
      updatedAt: '2024-05-30T11:20:00.000Z',
    },
  ],
  pagination: {
    page: 1,
    limit: 20,
    total: 3,
    totalPages: 1,
  },
};


export function useUsersQuery(options: UseUsersQueryOptions = {}) {
  const {
    page = 1,
    limit = 20,
    search,
    active,
    enabled = true,
    useMockOnError = false,
  } = options;

  const validatedPage = Math.max(1, page);
  const validatedLimit = Math.min(Math.max(1, limit), 100);

  const queryKey = ['users', { page: validatedPage, limit: validatedLimit, search, active }];

  const query = useQuery({
    queryKey,
    queryFn: async (): Promise<ListUsersResponse> => {
      if (useMockOnError) {
        try {
          return await getUsers(validatedPage, validatedLimit, search, active);
        } catch (error) {
          console.warn('[useUsersQuery] Fallback to mock data:', error);
          return MOCK_DATA;
        }
      }
      return getUsers(validatedPage, validatedLimit, search, active);
    },
    enabled,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 30, // 30 minutes
    retry: 1,
    refetchOnWindowFocus: false,
  });

  return {
    users: query.data?.data ?? [],
    pagination: query.data?.pagination ?? { page: 1, limit: 20, total: 0, totalPages: 0 },
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    isUsingMockData: useMockOnError && query.data === MOCK_DATA,
    error: query.error,
    refetch: query.refetch,
  };
}