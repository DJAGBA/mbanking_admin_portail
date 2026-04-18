import axios from '@/lib/axios';

export const login = async (username: string, password: string) => {
  let mockResponse = 'invalid_credentials';
  
  if ((username === 'test' && password === 'test') || (username === 'john.doe' && password === 'password123')) {
    mockResponse = 'success';
  } else if (username === '') {
    mockResponse = 'missing_fields';
  } else if (password === '') {
    mockResponse = 'invalid_credentials';
  }

  const response = await axios.post('/auth/login', {
    username,
    password,
  }, {
    headers: {
      'x-mock-response-name': mockResponse
    }
  });
  
  const code = response.data?.status?.code;
  let errorMsg = response.data?.status?.message || response.data?.status?.description;
  
  if (code === 4010) {
    const validUsers = ['test', 'john.doe'];
    errorMsg = validUsers.includes(username) ? 'Mot de passe incorrect' : 'Nom d\'utilisateur incorrect';
  }
  
  if (code >= 4000 || code === 401) {
    throw new Error(errorMsg || 'Login failed');
  }
  
  return response.data;
};