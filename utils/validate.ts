export const isEmail = (value: string) => /^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(value)

export const isPhone = (value: string) => /^1[3-9]\d{9}$/.test(value)

export const required = (value: unknown) =>
  value !== null && value !== undefined && String(value).trim() !== ''
