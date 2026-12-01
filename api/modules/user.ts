import { http } from '~/api/request'

export type UserStatus = 'active' | 'disabled'

export interface UserItem {
  id: number
  username: string
  nickname: string
  avatar?: string
  email: string
  phone: string
  role: string
  status: UserStatus
  createdAt: string
}

export interface UserQuery {
  page: number
  pageSize: number
  keyword?: string
  status?: string
}

export interface PageResult<T> {
  list: T[]
  total: number
}

export const getUserList = (query: UserQuery) => http.get<PageResult<UserItem>>('/api/users', query)

export const getUserDetail = (id: number | string) => http.get<UserItem>(`/api/users/${id}`)

export const createUser = (payload: Partial<UserItem>) => http.post<UserItem>('/api/users', payload)

export const updateUser = (id: number | string, payload: Partial<UserItem>) =>
  http.put<UserItem>(`/api/users/${id}`, payload)

export const deleteUser = (id: number | string) => http.delete<boolean>(`/api/users/${id}`)
