export default defineEventHandler(() => {
  const list = getUsers()
  const totalUsers = list.length
  const activeUsers = list.filter((user) => user.status === 'active').length
  const newToday = 6

  const trend = Array.from({ length: 7 }).map((_, index) => {
    const date = new Date(Date.now() - (6 - index) * 86400000)
    return {
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      value: 20 + ((index * 7 + 13) % 35)
    }
  })

  const roleMap = new Map<string, number>()
  list.forEach((user) => {
    roleMap.set(user.role, (roleMap.get(user.role) || 0) + 1)
  })
  const roles = Array.from(roleMap.entries()).map(([name, value]) => ({ name, value }))

  return ok({
    totalUsers,
    activeUsers,
    newToday,
    growth: 12.6,
    trend,
    roles
  })
})
