import { http } from '~/api/request'

export interface UserProfile {
  id: number
  username: string
  nickname: string
  avatar?: string
  roles: string[]
  email?: string
}

export interface LoginPayload {
  username: string
  password: string
}

export interface LoginResult {
  token: string
  user: UserProfile
}

export const loginApi = (payload: LoginPayload) => http.post<LoginResult>('/api/auth/login', payload)

export const meApi = () => http.get<UserProfile>('/api/auth/me')

export const logoutApi = () => http.post<boolean>('/api/auth/logout')
