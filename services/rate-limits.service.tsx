import axios from '@/lib/axios';
import type {
  AssignPlanRequest,
  UpdateCustomLimitsRequest,
  ListRateLimitsResponse,
  GetRateLimitResponse,
  RateLimitHistoryResponse,
} from '@/src/types/rate-limit';

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

export const getRateLimits = async (
  page: number = 1,
  limit: number = 20,
  planName?: string,
  active?: boolean
) => {
  if (USE_MOCK) {
    // Données hardcodées directement — pas d'appel Postman
    return {
      data: {
        items: [
          {
            id: 1,
            userId: 1,
            username: "jane.doe",
            email: "jane.doe@example.com",
            planName: "premium",
            planDisplayName: "Premium Plan",
            pointsPerMinute: 45,
            pointsPerHour: 1000,
            pointsPerDay: 10000,
            customPointsPerMinute: 45,
            customPointsPerHour: null,
            customPointsPerDay: null,
            startDate: "2025-01-01T00:00:00Z",
            endDate: "2026-12-31T23:59:59Z",
            active: true,
            createdAt: "2025-01-01T00:00:00Z",
            updatedAt: "2025-01-01T00:00:00Z"
          }
        ],
        pagination: {
          page: 1,
          limit: 20,
          total: 1,
          totalPages: 1,
          hasNext: false,
          hasPrev: false,
        }
      }
    };
  }

  const response = await axios.get<ListRateLimitsResponse>(
    `/rate-limits?page=${page}&limit=${limit}`
  );
  return response.data;
};

export const getRateLimitByUser = async (userId: string) => {
  if (USE_MOCK) {
    return {
      id: 1,
      userId: Number(userId),
      username: "jane.doe",
      email: "jane.doe@example.com",
      planName: "premium",
      planDisplayName: "Premium Plan",
      pointsPerMinute: 45,
      pointsPerHour: 1000,
      pointsPerDay: 10000,
      customPointsPerMinute: 45,
      customPointsPerHour: null,
      customPointsPerDay: null,
      startDate: "2025-01-01T00:00:00Z",
      endDate: "2026-12-31T23:59:59Z",
      active: true,
    };
  }

  const response = await axios.get<GetRateLimitResponse>(
    `/rate-limits/users/${userId}`
  );
  return response.data.data;
};

export const assignPlan = async (userId: string, data: AssignPlanRequest) => {
  if (USE_MOCK) {
    return { userId, ...data };
  }
  const response = await axios.post<GetRateLimitResponse>(
    `/rate-limits/users/${userId}/assign`, data
  );
  return response.data.data;
};

export const updateCustomLimits = async (
  userId: string,
  data: UpdateCustomLimitsRequest
) => {
  if (USE_MOCK) {
    return { userId, ...data };
  }
  const response = await axios.patch<GetRateLimitResponse>(
    `/rate-limits/users/${userId}/custom-limits`, data
  );
  return response.data.data;
};

export const deactivateUserPlan = async (userId: string) => {
  if (USE_MOCK) {
    return { success: true };
  }
  const response = await axios.delete(`/rate-limits/users/${userId}`);
  return response.data;
};

export const getRateLimitHistory = async (
  userId: string,
  page: number = 1,
  limit: number = 20,
  action?: string,
) => {
  if (USE_MOCK) {
    return {
      data: {
        items: [
          {
            id: 1,
            action: 'created' as const,
            planName: 'premium',
            createdAt: '2025-01-01T00:00:00Z',
            notes: 'Plan initial',
          }
        ],
        pagination: {
          page: 1,
          limit: 20,
          total: 1,
          totalPages: 1,
        }
      }
    };
  }

  const response = await axios.get<RateLimitHistoryResponse>(
    `/rate-limits/users/${userId}/history?page=${page}&limit=${limit}`
  );
  return response.data;
};