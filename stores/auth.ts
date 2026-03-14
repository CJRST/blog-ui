import { defineStore } from 'pinia'
import type { LoginResponse } from '~/composables/api-types'
import { apiRequest } from '~/composables/use-api'

export const useAuthStore = defineStore('auth', () => {
  const token = useCookie<string | null>('blog_token', {
    default: () => null,
    sameSite: 'lax'
  })

  const isLoggedIn = computed(() => !!token.value)

  async function login(username: string, password: string) {
    const resp = await apiRequest<LoginResponse>('/admin/auth/login', {
      method: 'POST',
      body: { username, password }
    })
    token.value = resp.token
  }

  function logout() {
    token.value = null
  }

  return { token, isLoggedIn, login, logout }
})
