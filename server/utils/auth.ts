import type { H3Event } from 'h3'

export function getAuthToken(event: H3Event): string {
  const authorization = getHeader(event, 'authorization')
  if (authorization?.startsWith('Bearer ')) {
    return authorization.slice(7)
  }
  return getCookie(event, 'token') || ''
}

export function isAuthenticated(event: H3Event): boolean {
  return !!getAuthToken(event)
}
