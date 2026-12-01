import { describe, expect, it } from 'vitest'
import { isEmail, isPhone, required } from '../../utils/validate'

describe('validate utils', () => {
  it('isEmail', () => {
    expect(isEmail('user@example.com')).toBe(true)
    expect(isEmail('user.name+tag@sub.example.cn')).toBe(true)
    expect(isEmail('not-an-email')).toBe(false)
    expect(isEmail('a@b')).toBe(false)
  })

  it('isPhone', () => {
    expect(isPhone('13812345678')).toBe(true)
    expect(isPhone('12345678901')).toBe(false)
    expect(isPhone('1381234567')).toBe(false)
  })

  it('required', () => {
    expect(required('value')).toBe(true)
    expect(required(0)).toBe(true)
    expect(required('')).toBe(false)
    expect(required('   ')).toBe(false)
    expect(required(null)).toBe(false)
    expect(required(undefined)).toBe(false)
  })
})
