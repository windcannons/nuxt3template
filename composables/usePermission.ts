/**
 * 权限判断（演示版：admin 拥有全部权限，其余按角色名匹配）
 */
export function usePermission() {
  const { roles } = useAuth()

  const hasPermission = (permission: string | string[]) => {
    if (!roles.value.length) return false
    if (roles.value.includes('admin')) return true
    const need = Array.isArray(permission) ? permission : [permission]
    return need.some((item) => roles.value.includes(item))
  }

  return { hasPermission }
}
