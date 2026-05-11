import axios from '@/lib/axios';
import type {
  Plan,
  CreatePlanRequest,
  UpdatePlanRequest,
  ListPlansResponse,
  GetPlanResponse,
} from '@/src/types/plan';

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

// GET /plans
export const getPlans = async (
  page: number = 1,
  limit: number = 20,
  active?: boolean
) => {
  const params = new URLSearchParams();
  params.append('page', page.toString());
  params.append('limit', Math.min(limit, 100).toString());
  if (active !== undefined) params.append('active', active.toString());

  if (USE_MOCK) {
    // Mock data for list and list_active
    const allItems = [
      {
        id: 1,
        name: "premium",
        displayName: "Premium Plan",
        pointsPerMinute: 60,
        pointsPerHour: 1000,
        pointsPerDay: 10000,
        description: "High throughput plan",
        active: true,
        createdAt: "2025-01-01T00:00:00Z",
        updatedAt: "2025-01-01T00:00:00Z"
      },
      {
        id: 2,
        name: "free",
        displayName: "Free Plan",
        pointsPerMinute: 10,
        pointsPerHour: 100,
        pointsPerDay: 1000,
        description: "High throughput plan",
        active: true,
        createdAt: "2025-01-01T00:00:00Z",
        updatedAt: "2025-01-01T00:00:00Z"
      }
    ];
    let items = allItems;
    if (active !== undefined) {
      items = items.filter(plan => plan.active === active);
    }
    const total = items.length;
    const startIndex = (page - 1) * limit;
    const paginatedItems = items.slice(startIndex, startIndex + limit);
    return {
      status: {
        code: 200,
        message: "Success",
        description: "Request has been executed successfully"
      },
      data: {
        items: paginatedItems,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
          hasNext: false,
          hasPrev: false
        }
      }
    };
  }

  const response = await axios.get<ListPlansResponse>(`/plans?${params.toString()}`);
  return response.data;
};

// GET /plans/:id
export const getPlanById = async (id: string) => {
  if (USE_MOCK) {
    const mockResponse = ['1', '2', '3'].includes(id) ? 'found' : 'not_found';

    const response = await axios.get<GetPlanResponse>(
      `/plans/${id}`,
      { headers: { 'x-mock-response-name': mockResponse } }
    );

    return response.data.data;
  }

  const response = await axios.get<GetPlanResponse>(`/plans/${id}`);
  return response.data.data;
};

// POST /plans
export const createPlan = async (data: CreatePlanRequest) => {
  if (USE_MOCK) {
    let mockResponse = 'created';

    if (!data.name || !data.displayName || !data.pointsPerMinute || !data.pointsPerHour) {
      mockResponse = 'missing_field';
    }

     if (data.name === 'premium' || data.name === 'free') {
      mockResponse = 'conflict_name';
    }

    const response = await axios.post<GetPlanResponse>(
      '/plans',
      data,
      { headers: { 'x-mock-response-name': mockResponse } }
    );

    const now = new Date().toISOString();
    return {
      ...response.data.data,
      ...data,
      id: Date.now(),
      active: true,
      createdAt: now,
    } as Plan;
  }

  const response = await axios.post<GetPlanResponse>('/plans', data);
  return response.data.data;
};

// PUT /plans/:id
export const updatePlan = async (id: string, data: UpdatePlanRequest) => {
  if (USE_MOCK) {
    let mockResponse = 'updated';

    if (!data || Object.keys(data).length === 0) {
      mockResponse = 'not_found';
    }

    const response = await axios.put<GetPlanResponse>(
      `/plans/${id}`,
      data,
      { headers: { 'x-mock-response-name': mockResponse } }
    );

    return {
      ...response.data.data,
      ...data,
      updatedAt: new Date().toISOString(),
    };
  }

  const response = await axios.put<GetPlanResponse>(`/plans/${id}`, data);
  return response.data.data;
};