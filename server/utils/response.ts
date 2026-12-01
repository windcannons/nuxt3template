export function ok<T>(data: T, message = 'ok') {
  return { code: 200, message, data }
}

export function fail(message: string, code = 400) {
  return { code, message, data: null }
}
