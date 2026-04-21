/**
 * API Endpoints Constants
 * Centralized definition of all API endpoints
 */

export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    VERIFY: '/auth/verify',
  },

  // Users endpoints
  USERS: {
    LIST: '/users',
    CREATE: '/users',
    GET_BY_ID: (id: string) => `/users/${id}`,
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
    
    // User actions
    ACTIVATE: (id: string) => `/users/${id}/activate`,
    DEACTIVATE: (id: string) => `/users/${id}/deactivate`,
    RESET_PASSWORD: (id: string) => `/users/${id}/reset-password`,
    REVOKE_TOKEN: (id: string) => `/users/${id}/revoke-token`,
  },

  // Plans endpoints (future)
  PLANS: {
    LIST: '/plans',
    CREATE: '/plans',
    GET_BY_ID: (id: string) => `/plans/${id}`,
    UPDATE: (id: string) => `/plans/${id}`,
    DELETE: (id: string) => `/plans/${id}`,
  },

  // Rate Limits endpoints (future)
  RATE_LIMITS: {
    LIST: '/rate-limits',
    CREATE: '/rate-limits',
    GET_BY_ID: (id: string) => `/rate-limits/${id}`,
    UPDATE: (id: string) => `/rate-limits/${id}`,
    DELETE: (id: string) => `/rate-limits/${id}`,
    
    BY_PLANS: '/rate-limits/plans',
    BY_URLS: '/rate-limits/urls',
  },

  // Banks endpoints (future)
  BANKS: {
    LIST: '/banks',
    CREATE: '/banks',
    GET_BY_ID: (id: string) => `/banks/${id}`,
    UPDATE: (id: string) => `/banks/${id}`,
    DELETE: (id: string) => `/banks/${id}`,
  },

  // Tokens endpoints (future)
  TOKENS: {
    LIST: '/tokens',
    REVOKE: (id: string) => `/tokens/${id}/revoke`,
    REVOKE_ALL: (userId: string) => `/users/${userId}/tokens/revoke-all`,
  },
} as const;

/**
 * API Configuration
 */
export const API_CONFIG = {
  // Base URL is set in process.env.NEXT_PUBLIC_API_URL (via lib/axios.ts)
  // Default timeout in lib/axios.ts is 10000ms
  
  // Use mock API for development
  USE_MOCK: process.env.NEXT_PUBLIC_USE_MOCK === 'true',
  
  // API Base URL
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
} as const;

/**
 * Mock Scenarios for testing
 */
export const MOCK_SCENARIOS = {
  // Auth
  AUTH_SUCCESS: 'success',
  AUTH_INVALID_CREDENTIALS: 'invalid_credentials',
  AUTH_MISSING_FIELDS: 'missing_fields',
  
  // Users
  USERS_LIST: 'list_users',
  USERS_FOUND: 'found',
  USERS_NOT_FOUND: 'not_found',
  USERS_CREATED: 'created',
  USERS_CONFLICT_USERNAME: 'conflict_username',
  USERS_MISSING_EMAIL: 'missing_email',
  USERS_UNKNOWN_FIELD: 'unknown_field',
} as const;
