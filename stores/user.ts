import { defineStore } from 'pinia'
import type { UserProfile } from '~/api/modules/auth'

/**
 * 用户信息 Store
 * token 存储在 Cookie 中（见 useAuth），此处只保存展示用的用户资料
 */
export const useUserStore = defineStore('user', () => {
  const profile = ref<UserProfile | null>(null)

  const setProfile = (value: UserProfile | null) => {
    profile.value = value
  }

  const reset = () => {
    profile.value = null
  }

  return { profile, setProfile, reset }
})
