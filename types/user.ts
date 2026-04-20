export interface UserData {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
}

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  role?: string;
}

export interface ListUsersParams {
  page: number;
  limit: number;
  search?: string;
  role?: string;
  isActive?: boolean;
}

export interface ListUsersResponse {
  data: UserData[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface ActivateUserRequest {
  isActive: boolean;
}

export interface ResetPasswordResponse {
  message: string;
  newPassword?: string;
}
