import type { H3Event } from 'h3'

/**
 * 站点绝对地址：优先取 NUXT_PUBLIC_SITE_URL，未配置时回退到当前请求的 host
 */
export function getSiteUrl(event: H3Event): string {
  const configured = useRuntimeConfig(event).public.siteUrl
  if (configured) return String(configured).replace(/\/+$/, '')

  const host = getRequestHeader(event, 'host') || 'localhost:3000'
  const proto = getRequestHeader(event, 'x-forwarded-proto') || 'http'
  return `${proto}://${host}`
}
