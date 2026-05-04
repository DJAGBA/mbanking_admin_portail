
import axios from '@/lib/axios';

export const login = async (username: string, password: string) => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

  if (USE_MOCK) {
    const response = await axios.post('/auth/login',
      { username, password },
      { headers: { 'x-mock-response-name': 'success' } }
    );
    return response.data;
  }

  const response = await axios.post('/auth/login', { username, password });
  return response.data;
};
