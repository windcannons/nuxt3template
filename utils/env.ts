/**
 * 环境判断：优先使用 Nuxt 内置 import.meta，避免 SSR 下 process.env 不稳定
 */

export function isProd() {
  return !import.meta.dev
}

export function isDev() {
  return import.meta.dev
}
