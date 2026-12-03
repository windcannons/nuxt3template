import { http } from '~/api/request'
import type {
  CreateUserPayload,
  RoleValue,
  StatusValue,
  UpdateUserPayload,
  UserQuery
} from '~/shared/schema'

export type UserStatus = StatusValue

export interface UserItem {
  id: number
  username: string
  nickname: string
  avatar?: string
  email: string
  phone: string
  role: RoleValue
  status: UserStatus
  createdAt: string
}

export interface PageResult<T> {
  list: T[]
  total: number
}

/**
 * 所有 getUserList / getUserDetail / createUser 等函数的 query / body 类型
 * 直接复用 shared/schema.ts 的 zod 推断类型，客户端 ↔ 服务端保持一致
 */

export const getUserList = (query: UserQuery) =>
  http.get<PageResult<UserItem>, UserQuery>('/api/users', query)

export const getUserDetail = (id: number | string) => http.get<UserItem>(`/api/users/${id}`)

export const createUser = (payload: CreateUserPayload) =>
  http.post<UserItem, CreateUserPayload>('/api/users', payload)

export const updateUser = (id: number | string, payload: UpdateUserPayload) =>
  http.put<UserItem, UpdateUserPayload>(`/api/users/${id}`, payload)

export const deleteUser = (id: number | string) => http.delete<boolean>(`/api/users/${id}`)
