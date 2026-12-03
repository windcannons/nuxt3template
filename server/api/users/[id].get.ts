import { getValidatedParam } from '~/shared/schema'
import { z } from 'zod'
import { isAuthenticated } from '~/server/utils/auth'
import { findUser } from '~/server/utils/users'
import { ok, fail } from '~/server/utils/response'

export default defineEventHandler((event) => {
  if (!isAuthenticated(event)) return fail('未登录', 401)

  const id = getValidatedParam(event, 'id', z.coerce.number().int().positive())
  const user = findUser(id)
  if (!user) return fail('用户不存在', 404)

  return ok(user)
})
