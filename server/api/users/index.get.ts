import { getValidatedQuery, userQuerySchema } from '~/shared/schema'
import { isAuthenticated } from '~/server/utils/auth'
import { getUsers } from '~/server/utils/users'
import { ok, fail } from '~/server/utils/response'

export default defineEventHandler((event) => {
  if (!isAuthenticated(event)) return fail('未登录', 401)

  const { page, pageSize, keyword, status } = getValidatedQuery(event, userQuerySchema)

  let list = getUsers()
  if (keyword) {
    list = list.filter(
      (user) =>
        user.username.toLowerCase().includes(keyword) ||
        user.nickname.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword)
    )
  }
  if (status) {
    list = list.filter((user) => user.status === status)
  }

  const total = list.length
  const start = (page - 1) * pageSize
  const paged = list.slice(start, start + pageSize)

  return ok({ list: paged, total })
})
