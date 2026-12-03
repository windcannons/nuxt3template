import type { CreateUserPayload, RoleValue, StatusValue, UpdateUserPayload } from '~/shared/schema'

export type UserStatus = StatusValue

export interface ServerUser {
  id: number
  username: string
  nickname: string
  email: string
  phone: string
  role: RoleValue
  status: UserStatus
  createdAt: string
}

const roles: RoleValue[] = ['admin', 'editor', 'viewer']
const nicknames = [
  '张伟',
  '李娜',
  '王强',
  '刘洋',
  '陈静',
  '杨帆',
  '赵敏',
  '周杰',
  '吴磊',
  '徐静',
  '孙悦',
  '马超',
  '朱琳',
  '胡军',
  '郭涛',
  '何洁',
  '林峰',
  '高圆',
  '罗宾',
  '梁静',
  '宋佳',
  '唐嫣',
  '许晴',
  '邓超',
  '冯绍',
  '曹颖'
]

const seed: ServerUser[] = nicknames.map((nickname, index) => ({
  id: index + 1,
  username: index === 0 ? 'admin' : `user${String(index + 1).padStart(2, '0')}`,
  nickname,
  email: `user${index + 1}@example.com`,
  phone: `138${String(10000000 + index * 137).slice(0, 8)}`,
  role: roles[index % roles.length],
  status: index % 7 === 0 ? 'disabled' : 'active',
  createdAt: new Date(Date.now() - index * 86400000 * 3).toISOString()
}))

// 内存数据，重启后重置（仅用于模板演示）
let userList: ServerUser[] = [...seed]

export function getUsers() {
  return userList
}

export function findUser(id: number) {
  return userList.find((user) => user.id === id)
}

export function createUserRecord(payload: CreateUserPayload): ServerUser {
  const nextId = userList.reduce((max, user) => Math.max(max, user.id), 0) + 1
  const record: ServerUser = {
    id: nextId,
    username: payload.username,
    nickname: payload.nickname,
    email: payload.email,
    phone: payload.phone,
    role: payload.role,
    status: payload.status ?? 'active',
    createdAt: new Date().toISOString()
  }
  userList = [record, ...userList]
  return record
}

export function updateUserRecord(id: number, payload: UpdateUserPayload) {
  const index = userList.findIndex((user) => user.id === id)
  if (index === -1) return null
  userList[index] = { ...userList[index], ...payload, id }
  return userList[index]
}

export function deleteUserRecord(id: number) {
  const target = findUser(id)
  if (!target) return false
  userList = userList.filter((user) => user.id !== id)
  return true
}
