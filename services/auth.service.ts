import axios from '@/lib/axios';

export const login = async (username: string, password: string) => {
  const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';
  
  // Mode mock pour tester avec l'API Postman
  if (USE_MOCK) {
    let mockResponse = 'invalid_credentials';
    
    if ((username === 'test' && password === 'test') || (username === 'john.doe' && password === 'password123')) {
      mockResponse = 'success';
    } else if (username === '') {
      mockResponse = 'missing_fields';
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
  }
  
  // Mode production - vraie API
  const response = await axios.post('/auth/login', {
    username,
    password,
  });
  
  const code = response.data?.status?.code;
  const errorMsg = response.data?.status?.message || response.data?.status?.description;
  
  if (code >= 4000 || code === 401) {
    throw new Error(errorMsg || 'Login failed');
  }
  
  return response.data;
};