import axios from '@/lib/axios';
import type {
  CreateUrlRequest,
  AssignUrlUserRequest,
  UpdateUrlUserRequest,
  ListUrlsResponse,
  GetUrlResponse,
  ListUrlUsersResponse,
  GetUrlUserResponse,
} from '@/src/types/url-limit';

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

const MOCK_URLS = [
  {
    id: 1,
    url: '/mpay-debit/v1/process',
    active: true,
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 2,
    url:'/mpay-debit/v1/transactionid',
    active: true,
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z',
  },

];

const MOCK_URL_USERS = [
  {
    id: 1,
    userId: 1,
    username: 'jane.doe',
    email: 'jane.doe@example.com',
    pointsPerMinute: 50,
    pointsPerHour: 500,
    pointsPerDay: 5000,
    active: true,
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 2,
    userId: 2,
    username: 'john.doe',
    email: 'john.doe@example.com',
    pointsPerMinute: 30,
    pointsPerHour: 300,
    pointsPerDay: 3000,
    active: true,
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-01-01T00:00:00Z',
  },
];

// GET /url-limits
export const getUrlLimits = async (page: number = 1, limit: number = 20) => {
  if (USE_MOCK) {
    const total = MOCK_URLS.length;
    const startIndex = (page - 1) * limit;
    const items = MOCK_URLS.slice(startIndex, startIndex + limit);
    return {
      data: {
        items,
        pagination: { 
          page, 
          limit, 
          total, 
          totalPages: Math.ceil(total / limit) 
        }
      }
    };
  }
  const response = await axios.get<ListUrlsResponse>(`/list_url?page=${page}&limit=${limit}`);
  return response.data;
};

// GET /url-limits/:id
export const getUrlLimitById = async (id: string) => {
  if (USE_MOCK) {
    const found = MOCK_URLS.find(u => String(u.id) === String(id));
    if (!found) throw new Error('not_found');
    return found;
  }

  try {
    const response = await axios.get<GetUrlResponse>(`/found_url/${id}`);
    return response.data.data;
  } catch (error) {
    throw new Error('not_found');
  }
};
// POST /url-limits
export const createUrlLimit = async (data: CreateUrlRequest) => {
  if (USE_MOCK) {
    if (!data.url) throw new Error('missing_url');
    const exists = MOCK_URLS.find(u => u.url === data.url);
    if (exists) throw new Error('conflict_url');
    
    return {
      id: Date.now(),
      url: data.url,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  try {
    const response = await axios.post<GetUrlResponse>('/created_url', data);
    return response.data.data;
  } catch (error: any) {
    if (error.response?.status === 4090) throw new Error('conflict_url');
    if (error.response?.status === 4000) throw new Error('missing_url');
    throw error;
  }
};

// DELETE /url-limits/:id
export const deleteUrlLimit = async (id: string) => {
  if (USE_MOCK) {
    const found = MOCK_URLS.find(u => String(u.id) === String(id));
    if (!found) throw new Error('not_found');
    return { status: 'deleted' };
  }

  try {
    const response = await axios.delete(`/deleted/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('not_found');
  }
};

// GET /url-limits/:id/users
export const getUrlLimitUsers = async (id: string, page: number = 1, limit: number = 20) => {
  if (USE_MOCK) {
    if (MOCK_URL_USERS.length === 0) throw new Error('empty_url');
    
    const total = MOCK_URL_USERS.length;
    const startIndex = (page - 1) * limit;
    const items = MOCK_URL_USERS.slice(startIndex, startIndex + limit);
    
    return {
      data: {
        items,
        pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
      }
    };
  }

  try {
    const response = await axios.get<ListUrlUsersResponse>(
      `/list_user_url/${id}?page=${page}&limit=${limit}`
    );

    if (!response.data?.data?.items || response.data.data.items.length === 0) {
      throw new Error('empty_url');
    }

    return response.data;
  } catch (error: any) {

    if (error.response?.status === 404) {
      throw new Error('url_not_found');
    }
    throw error;
  }
};

// POST /url-limits/:id/users/:userId/assign
export const assignUrlLimitUser = async (
  id: string,
  userId: string,
  data: AssignUrlUserRequest
) => {
  if (USE_MOCK) {
    // Vérification des quotas obligatoires
    if (!data.pointsPerMinute || !data.pointsPerHour) {
      throw new Error('missing_quotas');
    }
    
    // Vérification du conflit (déjà assigné)
    const exists = MOCK_URL_USERS.find(u => String(u.userId) === String(userId));
    if (exists) throw new Error('conflict_assigned');
    
    return { status: 'assigned_url', ...data };
  }

  try {
    // Appel vers l'endpoint de succès
    const response = await axios.post<GetUrlUserResponse>(
      `/assigned_url/${id}/${userId}`,
      data
    );
    return response.data.data;
  } catch (error: any) {
    // Gestion des erreurs spécifiques
    if (error.response?.status === 409) {
      throw new Error('conflict_assigned');
    }
    if (error.response?.status === 404) {
      throw new Error('not_found');
    }
    throw error;
  }
};
// PUT /url-limits/:id/users/:userId
export const updateUrlLimitUser = async (
  id: string, 
  userId: string, 
  data: UpdateUrlUserRequest
) => {
  if (USE_MOCK) {
    const found = MOCK_URL_USERS.find(u => String(u.userId) === String(userId));
    if (!found) throw new Error('not_found_url_user');
    return { ...found, ...data };
  }

  try {
    const response = await axios.put<GetUrlUserResponse>(
      `/updated_url_user/${id}/${userId}`, 
      data
    );
    return response.data.data;
  } catch (error) {
    throw new Error('not_found_url_user');
  }
};

// DELETE /url-limits/:id/users/:userId
export const deleteUrlLimitUser = async (id: string, userId: string) => {
  if (USE_MOCK) {
    const found = MOCK_URL_USERS.find(u => String(u.userId) === String(userId));
    if (!found) throw new Error('not_found');
    return { status: 'deleted' };
  }

  try {
    // Appel vers l'endpoint de suppression
    const response = await axios.delete(`/deleted/${id}/${userId}`);
    return response.data;
  } catch (error) {
    throw new Error('not_found');
  }
};
