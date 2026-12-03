import { getValidatedParam, readValidatedBody, updateUserSchema } from '~/shared/schema'
import { z } from 'zod'
import { isAuthenticated } from '~/server/utils/auth'
import { updateUserRecord } from '~/server/utils/users'
import { ok, fail } from '~/server/utils/response'

export default defineEventHandler(async (event) => {
  if (!isAuthenticated(event)) return fail('未登录', 401)

  const id = getValidatedParam(event, 'id', z.coerce.number().int().positive())
  const body = await readValidatedBody(event, updateUserSchema)
  const record = updateUserRecord(id, body)
  if (!record) return fail('用户不存在', 404)

  return ok(record)
})
