// services/auth.service.ts
import axios from '@/lib/axios';

export const login = async (email: string, password: string) => {
  const response = await axios.post('/auth/login', {
    email,
    password,
  });
  return response.data;
};