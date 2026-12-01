/**
 * 常用格式化工具
 */
export function formatDateTime(value: string | number | Date, withTime = true): string {
  if (!value) return '-'
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return '-'
  const pad = (num: number) => String(num).padStart(2, '0')
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
  if (!withTime) return day
  return `${day} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

export function formatMoney(value: number, fractionDigits = 2, symbol = '¥'): string {
  if (typeof value !== 'number' || Number.isNaN(value)) return '-'
  return `${symbol}${value.toLocaleString('zh-CN', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits
  })}`
}

export function formatNumber(value: number, fractionDigits = 0): string {
  if (typeof value !== 'number' || Number.isNaN(value)) return '-'
  return value.toLocaleString('zh-CN', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits
  })
}

export function truncate(text: string, length = 20, suffix = '...'): string {
  if (!text) return ''
  return text.length > length ? `${text.slice(0, length)}${suffix}` : text
}

export function maskPhone(phone: string): string {
  if (!phone || phone.length < 7) return phone || '-'
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}
