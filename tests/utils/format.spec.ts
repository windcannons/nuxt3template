import { describe, expect, it } from 'vitest'
import {
  formatDateTime,
  formatMoney,
  formatNumber,
  maskPhone,
  truncate
} from '../../utils/format'

describe('format utils', () => {
  it('formatDateTime 输出日期与时间', () => {
    const date = new Date(2026, 0, 2, 3, 4, 5)
    expect(formatDateTime(date)).toBe('2026-01-02 03:04:05')
    expect(formatDateTime(date, false)).toBe('2026-01-02')
  })

  it('formatDateTime 对非法值返回占位符', () => {
    expect(formatDateTime('')).toBe('-')
    expect(formatDateTime('not-a-date')).toBe('-')
  })

  it('formatMoney 保留小数并添加货币符号', () => {
    expect(formatMoney(1234.5)).toBe('¥1,234.50')
    expect(formatMoney(0, 0)).toBe('¥0')
  })

  it('formatNumber 千分位格式化', () => {
    expect(formatNumber(1234567)).toBe('1,234,567')
  })

  it('truncate 超长截断', () => {
    expect(truncate('abcdefghij', 5)).toBe('abcde...')
    expect(truncate('abc', 5)).toBe('abc')
  })

  it('maskPhone 隐藏中间四位', () => {
    expect(maskPhone('13812345678')).toBe('138****5678')
    expect(maskPhone('')).toBe('-')
  })
})
