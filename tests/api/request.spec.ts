import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError, request } from '../../api/request'

const token = { value: 'session-token' }
const fetchMock = vi.fn()
const navigateMock = vi.fn()

vi.stubGlobal('$fetch', fetchMock)
vi.stubGlobal('useRuntimeConfig', () => ({
  public: {
    apiBase: '',
    apiSuccessCode: 200,
    apiCodeField: 'code',
    apiMessageField: 'message',
    apiDataField: 'data'
  }
}))
vi.stubGlobal('useCookie', () => token)
vi.stubGlobal('navigateTo', navigateMock)

describe('request', () => {
  beforeEach(() => {
    fetchMock.mockReset()
    navigateMock.mockReset()
    token.value = 'session-token'
  })

  it('解包成功响应', async () => {
    fetchMock.mockResolvedValue({ code: 200, message: 'ok', data: { id: 1 } })

    await expect(request<{ id: number }>('/success')).resolves.toEqual({ id: 1 })
  })

  it('HTTP 401 统一转换错误并清理登录态', async () => {
    fetchMock.mockRejectedValue(
      Object.assign(new Error('Request failed'), {
        status: 401,
        data: { message: 'HTTP 登录已过期' }
      })
    )

    const task = request('/http-401', { silent: true })
    await expect(task).rejects.toBeInstanceOf(ApiError)
    await expect(task).rejects.toMatchObject({ code: 401, message: 'HTTP 登录已过期' })
    expect(token.value).toBeNull()
    expect(navigateMock).toHaveBeenCalledWith('/login')
  })

  it('业务 401 与 HTTP 401 使用相同处理', async () => {
    fetchMock.mockResolvedValue({ code: 401, message: '业务登录已过期', data: null })

    const task = request('/business-401', { silent: true })
    await expect(task).rejects.toMatchObject({ code: 401, message: '业务登录已过期' })
    expect(token.value).toBeNull()
    expect(navigateMock).toHaveBeenCalledWith('/login')
  })

  it('路由守卫可关闭 401 自动跳转', async () => {
    fetchMock.mockResolvedValue({ code: 401, message: '会话无效', data: null })

    const task = request('/guard-401', { silent: true, redirectOnUnauthorized: false })
    await expect(task).rejects.toMatchObject({ code: 401 })
    expect(token.value).toBeNull()
    expect(navigateMock).not.toHaveBeenCalled()
  })
})
