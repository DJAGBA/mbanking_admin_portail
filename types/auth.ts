export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    username: string;
    password: string;
  };
}

export interface User {
  id: string;
  username: string;
  password: string;
  role: 'admin' | 'user';
}
