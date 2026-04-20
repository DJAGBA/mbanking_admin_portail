import axios from '@/lib/axios';
import type { 
  UserData, 
  CreateUserRequest, 
  UpdateUserRequest,
  ListUsersResponse,
  GetUserResponse,
} from '@/src/types/user';

// GET /users - Paginated list
export const getUsers = async (
  page: number = 1,
  limit: number = 20,
  search?: string,
  active?: boolean
) => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';
  
  const params = new URLSearchParams();
  params.append('page', page.toString());
  params.append('limit', Math.min(limit, 100).toString());
  if (search) params.append('search', search);
  if (active !== undefined) params.append('active', active.toString());

  if (USE_MOCK) {
    // Always fetch all users and filter on client side
    const mockResponse = 'list_users';
    
    const response = await axios.get<ListUsersResponse>(
      `/users?${params.toString()}`,
      {
        headers: { 'x-mock-response-name': mockResponse }
      }
    );
    
    const code = response.data?.status?.code;
    const errorMsg = response.data?.status?.message || response.data?.status?.description;
    
    if (code >= 4000 || code === 401) {
      throw new Error(errorMsg || 'Erreur lors de la récupération des utilisateurs');
    }
    
    // Filter results in mock mode
    let filteredItems = response.data.data.items || [];
    
    // Filter by search
    if (search) {
      const searchLower = search.toLowerCase();
      filteredItems = filteredItems.filter(user => 
        user.username.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower) ||
        user.name?.toLowerCase().includes(searchLower)
      );
    }
    
    // Filter by active status
    if (active !== undefined) {
      filteredItems = filteredItems.filter(user => user.active === active);
    }
    
    // Apply pagination
    const totalItems = filteredItems.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedItems = filteredItems.slice(startIndex, endIndex);
    
    // Return response with filtered results
    return {
      status: response.data.status,
      data: {
        items: paginatedItems,
        pagination: {
          page,
          limit,
          total: totalItems,
          totalPages: Math.ceil(totalItems / limit),
          hasNext: endIndex < totalItems,
          hasPrev: page > 1,
        }
      }
    };
  }

  // Production mode - real API
  const response = await axios.get<ListUsersResponse>(
    `/users?${params.toString()}`
  );
  
  const code = response.data?.status?.code;
  const errorMsg = response.data?.status?.message || response.data?.status?.description;
  
  if (code >= 4000 || code === 401) {
    throw new Error(errorMsg || 'Erreur lors de la récupération des utilisateurs');
  }
  
  return response.data;
};

// GET /users/:id - Details
export const getUserById = async (id: string) => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';
  
  if (USE_MOCK) {
    // Determine if user exists in mock
    // IDs 1 and 2 exist (jane.doe, john.doe)
    const mockResponse = ['1', '2'].includes(id) ? 'found' : 'not_found';
    
    const response = await axios.get<GetUserResponse>(
      `/users/${id}`,
      {
        headers: { 'x-mock-response-name': mockResponse }
      }
    );
    
    const code = response.data?.status?.code;
    const errorMsg = response.data?.status?.message || response.data?.status?.description;
    
    if (code >= 4000 || code === 401) {
      throw new Error(errorMsg || 'Utilisateur non trouvé');
    }
    
    return response.data.data;
  }
  
  // Production mode
  const response = await axios.get<GetUserResponse>(`/users/${id}`);
  
  const code = response.data?.status?.code;
  const errorMsg = response.data?.status?.message || response.data?.status?.description;
  
  if (code >= 4000 || code === 401) {
    throw new Error(errorMsg || 'Utilisateur non trouvé');
  }
  
  return response.data.data;
};

// POST /users - Create
export const createUser = async (data: CreateUserRequest) => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';
  
  if (USE_MOCK) {
    // In mock mode, use 'created' scenario by default
    // (Validations are on backend side)
    const mockResponse = 'created';
    
    const response = await axios.post<GetUserResponse>(
      '/users',
      data,
      {
        headers: { 'x-mock-response-name': mockResponse }
      }
    );
    
    const code = response.data?.status?.code;
    const errorMsg = response.data?.status?.message || response.data?.status?.description;
    
    if (code >= 4000 || code === 401) {
      throw new Error(errorMsg || 'Erreur lors de la création de l\'utilisateur');
    }
    
    return response.data.data;
  }
  
  // Production mode
  const response = await axios.post<GetUserResponse>('/users', data);
  
  const code = response.data?.status?.code;
  const errorMsg = response.data?.status?.message || response.data?.status?.description;
  
  if (code >= 4000 || code === 401) {
    throw new Error(errorMsg || 'Erreur lors de la création de l\'utilisateur');
  }
  
  return response.data.data;
};

// PUT /users/:id - Update
export const updateUser = async (id: string, data: UpdateUserRequest) => {
  const response = await axios.put<UserData>(`/users/${id}`, data);
  return response.data;
};

// PATCH /users/:id/activate - Activate
export const activateUser = async (id: string) => {
  const response = await axios.patch<UserData>(`/users/${id}/activate`);
  return response.data;
};

// PATCH /users/:id/deactivate - Deactivate
export const deactivateUser = async (id: string) => {
  const response = await axios.patch<UserData>(`/users/${id}/deactivate`);
  return response.data;
};

// POST /users/:id/reset-password - Reset password
export const resetPassword = async (id: string) => {
  const response = await axios.post<UserData>(`/users/${id}/reset-password`);
  return response.data;
};

// POST /users/:id/revoke-token - Revoke tokens
export const revokeTokens = async (id: string) => {
  const response = await axios.post<UserData>(`/users/${id}/revoke-token`);
  return response.data;
};

// DELETE /users/:id - Delete
export const deleteUser = async (id: string) => {
  const response = await axios.delete<null>(`/users/${id}`);
  return response.data;
};