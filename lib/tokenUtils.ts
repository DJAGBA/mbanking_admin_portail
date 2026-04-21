import Cookies from 'js-cookie'

interface TokenPayload {
  exp?: number
  iat?: number
  sub?: string
  aud?: string | string[]
  iss?: string
  [key: string]: string | number | string[] | undefined
}

const decodeToken = (token: string): TokenPayload | null => {
  try {
    const [, payload] = token.split('.')
    return JSON.parse(atob(payload))
  } catch {
    return null
  }
}

export const isTokenExpired = (token: string): boolean => {
  const payload = decodeToken(token)
  if (!payload?.exp) return false
  return Date.now() > payload.exp * 1000
}

export const getToken = (): string | undefined => Cookies.get('token')

export const removeToken = (): void => Cookies.remove('token')

export const isAuthenticated = (): boolean => {
  const token = getToken()
  return !!token && !isTokenExpired(token)
}

export const getTokenExpirationTime = (token: string): number | null => {
  const payload = decodeToken(token)
  if (!payload?.exp) return null
  const timeLeft = payload.exp * 1000 - Date.now()
  return timeLeft > 0 ? timeLeft : null
}
