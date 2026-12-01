export default defineEventHandler((event) => {
  if (!isAuthenticated(event)) {
    return fail('未登录', 401)
  }

  const query = getQuery(event)
  const page = Number(query.page) || 1
  const pageSize = Number(query.pageSize) || 10
  const keyword = String(query.keyword || '').trim().toLowerCase()
  const status = String(query.status || '').trim()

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
