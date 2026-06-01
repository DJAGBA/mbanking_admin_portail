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
  
  return {
    status: response.data.status,
    data: response.data.data,
  };
};

// GET /users/:id - Details
export const getUserById = async (id: string) => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';
  
  if (USE_MOCK) {
    // Determine if user exists in mock
    // IDs 1 and 2 exist, others don't
    const mockResponse = ['1', '2', '3'].includes(id) ? 'found' : 'not_found';
    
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
    const mockResponse = 'created'; 
    const response = await axios.post<GetUserResponse>(
      '/users',
      data,
      { headers: { 'x-mock-response-name': mockResponse } }
    );

    const code = response.data?.status?.code;
    const errorMsg = response.data?.status?.message || response.data?.status?.description;

    if (code >= 4000 || code === 401) {
      throw new Error(errorMsg || "Erreur lors de la création de l'utilisateur");
    }

    switch (mockResponse) {
      case 'conflict_username':
        throw new Error("Nom d'utilisateur déjà pris");
      case 'missing_email':
        throw new Error("Email obligatoire");
      case 'unknown_field':
        throw new Error("Champ non reconnu dans la requête");
      case 'created':
      default:
        {
          const now = new Date().toISOString();
          const newUser: UserData = {
            id: `mock_${Date.now()}`,
            username: data.username,
            email: data.email,
            name: data.name || '',
            active: data.active ?? true,
            version: data.version || 'v1',
            operation: data.operation || '',
            callbackUrl: data.callbackUrl || '',
            corporateMomoAccount: data.corporateMomoAccount || '',
            corporateMomoCode: data.corporateMomoCode || '',
            momoAlias: data.momoAlias || '',
            momoCode: data.momoCode || '',
            createdAt: now,
            updatedAt: now,
          };
          return newUser;
        }
    }
  }

  const response = await axios.post<GetUserResponse>('/users', data);
  const code = response.data?.status?.code;
  const errorMsg = response.data?.status?.message || response.data?.status?.description;

  if (code >= 4000 || code === 401) {
    throw new Error(errorMsg || "Erreur lors de la création de l'utilisateur");
  }

  return response.data.data;
};


// PUT /users/:id - Update
export const updateUser = async (
  userId: string,
  data: UpdateUserRequest
): Promise<UserData> => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

  if (USE_MOCK) {
    const mockResponse = 'updated';

    if (mockResponse === 'not_found_user') {
      throw new Error("Utilisateur introuvable");
    }

    if (mockResponse === 'empty_body') {
      throw new Error("Aucun champ fourni pour la mise à jour");
    }

    {
      const now = new Date().toISOString();
      const updatedUser: UserData = {
        id: userId,
        username: data.username || `mock_user_${userId}`,
        email: data.email || `mock_${userId}@example.com`,
        name: data.name || '',
        active: data.active ?? true,
        version: data.version || 'v1',
        operation: data.operation || '',
        callbackUrl: data.callbackUrl || '',
        corporateMomoAccount: data.corporateMomoAccount || '',
        corporateMomoCode: data.corporateMomoCode || '',
        momoAlias: data.momoAlias || '',
        momoCode: data.momoCode || '',
        createdAt: now,
        updatedAt: now,
      };
      return updatedUser;
    }
  }

  const response = await axios.put(`/users/${userId}`, data);
  const code = response.data?.status?.code;
  const errorMsg = response.data?.status?.message || response.data?.status?.description;

  if (code >= 4000 || code === 401) {
    throw new Error(errorMsg || "Erreur lors de la mise à jour");
  }

  return response.data.data!;
};

// PATCH /users/:id/activate - Activate
export const activateUser = async (id: string): Promise<UserData> => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

  if (USE_MOCK) {
    const mockResponse = "activated";

    if (mockResponse === "not_found") {
      throw new Error("Utilisateur introuvable");
    }

    {
      const now = new Date().toISOString();
      return {
        id: id,
        username: `mock_user_${id}`,
        email: `mock_${id}@example.com`,
        name: "Mock User",
        active: true,
        version: "v1",
        operation: "activated",
        callbackUrl: "",
        corporateMomoAccount: "",
        corporateMomoCode: "",
        momoAlias: "",
        momoCode: "",
        createdAt: now,
        updatedAt: now,
      };
    }
  }

  const response = await axios.patch(`/users/${id}/activate`);

  const code = response.data?.status?.code;
  const errorMsg =
    response.data?.status?.message || response.data?.status?.description;

  if (code >= 4000 || code === 401) {
    throw new Error(errorMsg || "Erreur lors de l’activation");
  }

  return response.data.data!;
};



// PATCH /users/:id/deactivate - Deactivate
export const deactivateUser = async (id: string): Promise<UserData> => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

  if (USE_MOCK) {
    const mockResponse = "deactivated"; // ou "not_found"

    if (mockResponse === "not_found") {
      throw new Error("Utilisateur introuvable");
    }

    {
      const now = new Date().toISOString();
      return {
        id: id,
        username: `mock_user_${id}`,
        email: `mock_${id}@example.com`,
        name: "Mock User",
        active: false,
        version: "v1",
        operation: "deactivated",
        callbackUrl: "",
        corporateMomoAccount: "",
        corporateMomoCode: "",
        momoAlias: "",
        momoCode: "",
        createdAt: now,
        updatedAt: now,
      };
    }
  }


  const response = await axios.patch(`/users/${id}/deactivate`);

  const code = response.data?.status?.code;
  const errorMsg =
    response.data?.status?.message || response.data?.status?.description;

  if (code >= 4000 || code === 401) {
    throw new Error(errorMsg || "Erreur lors de la désactivation");
  }

  return response.data.data!;
};

// POST /users/:id/reset-password - Reset password
export const resetPassword = async (
  id: string
): Promise<{ code: number; message: string; description: string }> => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

  if (USE_MOCK) {
    const mockResponse = "password_reset"; 

    switch (mockResponse) {
      case "password_reset":
        return {
          code: 200,
          message: "Success",
          description: "Mot de passe reinitialise — un nouvel email a ete envoye",
        };
      case "not_found":
        throw new Error("Utilisateur introuvable");
      case "no_email":
        throw new Error("Aucun email associé à cet utilisateur");
      default:
        throw new Error("Réponse mock inconnue");
    }
  }

 
  const response = await axios.post(`/users/${id}/reset-password`);

  const code = response.data?.status?.code;
  const errorMsg =
    response.data?.status?.message || response.data?.status?.description;

  if (code !== 200) {
    throw new Error(errorMsg || "Erreur lors de la réinitialisation du mot de passe");
  }

  return {
    code,
    message: response.data.status.message,
    description: response.data.status.description,
  };
};

// POST /users/:id/revoke-token - Revoke token
export const revokeTokens = async (
  id: string
): Promise<{ status: { code: number; message: string; description: string }; data: null }> => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

  if (USE_MOCK) {
    const mockResponse = "revoked"; 

    switch (mockResponse) {
      case "revoked":
        return {
          status: {
            code: 200,
            message: "Success",
            description: "Token révoqué avec succès",
          },
          data: null,
        };
      case "not_found":
        return {
          status: {
            code: 404,
            message: "Not Found",
            description: "Token introuvable ou déjà expiré",
          },
          data: null,
        };
      default:
        return {
          status: {
            code: 500,
            message: "Error",
            description: "Réponse mock inconnue",
          },
          data: null,
        };
    }
  }

  const response = await axios.post(`/users/${id}/revoke-token`);

  const code = response.data?.status?.code;
  const errorMsg =
    response.data?.status?.message || response.data?.status?.description;

  if (code !== 200) {
    throw new Error(errorMsg || "Erreur lors de la révocation du token");
  }

  return {
    status: response.data.status,
    data: response.data.data ?? null,
  };
};

// DELETE /users/:id - Delete
export const deleteUser = async (id: string) => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

  if (USE_MOCK) {
    const mockResponse = "deleted";

    if (mockResponse === "deleted") {
      return {
        status: {
          code: 200,
          message: "Success",
          description: "Utilisateur supprimé avec succès",
        },
        data: null,
      };
    }

    if (mockResponse === "not_found") {
      return {
        status: {
          code: 404,
          message: "Not Found",
          description: "Utilisateur introuvable",
        },
        data: null,
      };
    }
  }


  const response = await axios.delete(`/users/${id}`);

  const code = response.data?.status?.code;
  const errorMsg =
    response.data?.status?.message || response.data?.status?.description;

  if (code !== 200) {
    throw new Error(errorMsg || "Erreur lors de la suppression");
  }

  return {
    status: response.data.status,
    data: response.data.data ?? null,
  };
};

