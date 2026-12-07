import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'

/** 会话有效期，与登录接口 Cookie 的 maxAge 保持一致（7 天） */
const SESSION_MAX_AGE = 60 * 60 * 24 * 7
/** 仅开发环境使用的兜底密钥，生产环境必须配置 NUXT_SESSION_SECRET */
const DEV_SECRET = 'nuxt3-template-dev-only-secret'

/**
 * 会话密钥：优先读取 runtimeConfig.sessionSecret（NUXT_SESSION_SECRET）
 * 生产环境未配置时返回空字符串，此时所有会话都会被判定为无效
 */
function getSessionSecret(event: H3Event): string {
  const secret = useRuntimeConfig(event).sessionSecret
  if (secret) return secret
  return import.meta.dev ? DEV_SECRET : ''
}

function sign(payload: string, secret: string): string {
  return createHmac('sha256', secret).update(payload).digest('hex')
}

/** 生成带签名的会话 token，避免直接伪造 Cookie 通过鉴权 */
export function createSessionToken(event: H3Event): string {
  const secret = getSessionSecret(event)
  if (!secret) {
    throw new Error('未配置 NUXT_SESSION_SECRET，无法创建会话')
  }
  const payload = `${Date.now()}.${randomUUID()}`
  return `${payload}.${sign(payload, secret)}`
}

export function getAuthToken(event: H3Event): string {
  const authorization = getHeader(event, 'authorization')
  if (authorization?.startsWith('Bearer ')) {
    return authorization.slice(7)
  }
  return getCookie(event, 'token') || ''
}

/** 校验 token 签名与有效期：伪造、篡改或过期均视为未登录 */
export function isAuthenticated(event: H3Event): boolean {
  const token = getAuthToken(event)
  if (!token) return false

  const secret = getSessionSecret(event)
  if (!secret) return false

  const lastDot = token.lastIndexOf('.')
  if (lastDot <= 0) return false

  const payload = token.slice(0, lastDot)
  const signature = token.slice(lastDot + 1)
  const expected = sign(payload, secret)
  const signatureBuffer = Buffer.from(signature)
  const expectedBuffer = Buffer.from(expected)
  if (signatureBuffer.length !== expectedBuffer.length) return false
  if (!timingSafeEqual(signatureBuffer, expectedBuffer)) return false

  const issuedAt = Number(payload.split('.')[0])
  if (!Number.isFinite(issuedAt)) return false
  return Date.now() - issuedAt <= SESSION_MAX_AGE * 1000
}
