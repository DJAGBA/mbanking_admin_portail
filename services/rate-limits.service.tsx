import axios from '@/lib/axios';
import type {
  AssignPlanRequest,
  UpdateCustomLimitsRequest,
  ListRateLimitsResponse,
  GetRateLimitResponse,
  RateLimitHistoryResponse,
} from '@/src/types/rate-limit';

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

// GET /rate-limits
export const getRateLimits = async (
  page: number = 1,
  limit: number = 20,
  planName?: string,
  active?: boolean
) => {
  if (USE_MOCK) {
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

  const params = new URLSearchParams();
  params.append('page', page.toString());
  params.append('limit', Math.min(limit, 100).toString());
  if (planName) params.append('planName', planName);
  if (active !== undefined) params.append('active', active.toString());

  const response = await axios.get<ListRateLimitsResponse>(
    `/rate-limits?${params.toString()}`
  );
  return response.data;
};

// GET /rate-limits/users/:userId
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

// POST /rate-limits/users/:userId/assign
export const assignPlan = async (userId: string, data: AssignPlanRequest) => {
  if (USE_MOCK) {
    return { userId, ...data };
  }
  const response = await axios.post<GetRateLimitResponse>(
    `/rate-limits/users/${userId}/assign`, data
  );
  return response.data.data;
};

// PATCH /rate-limits/users/:userId/custom-limits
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

// DELETE /rate-limits/users/:userId
export const deactivateUserPlan = async (userId: string) => {
  if (USE_MOCK) {
    return { success: true };
  }
  const response = await axios.delete(`/rate-limits/users/${userId}`);
  return response.data;
};

// GET /rate-limits/users/:userId/history
export const getRateLimitHistory = async (
  userId: string,
  page: number = 1,
  limit: number = 20,
  action?: string,
  dateFrom?: string,
  dateTo?: string,
) => {
  if (USE_MOCK) {
    const allItems = [
      {
        id: 1,
        action: 'created' as const,
        planName: 'premium',
        createdAt: '2025-01-01T00:00:00Z',
        notes: 'Plan initial',
      },
      {
        id: 2,
        action: 'updated' as const,
        planName: 'premium',
        createdAt: '2025-02-01T10:00:00Z',
        notes: 'Quotas mis a jour',
      },
      {
        id: 3,
        action: 'expired' as const,
        planName: 'premium',
        createdAt: '2025-03-01T12:00:00Z',
        notes: 'Plan expire',
      },
    ];
    const filteredItems = action ? allItems.filter((item) => item.action === action) : allItems;
    const total = filteredItems.length;
    const startIndex = (page - 1) * limit;
    const items = filteredItems.slice(startIndex, startIndex + limit);
    return {
      data: {
        items,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.max(1, Math.ceil(total / limit)),
        }
      }
    };
  }

  const params = new URLSearchParams();
  params.append('page', page.toString());
  params.append('limit', Math.min(limit, 100).toString());
  if (action) params.append('action', action);
  if (dateFrom) params.append('dateFrom', dateFrom);
  if (dateTo) params.append('dateTo', dateTo);

  const response = await axios.get<RateLimitHistoryResponse>(
    `/rate-limits/users/${userId}/history?${params.toString()}`
  );
  return response.data;
};