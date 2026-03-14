export function useApiFetch<T>(url: string, options: Record<string, any> = {}) {
  const config = useRuntimeConfig()
  const token = useCookie<string | null>('blog_token', { default: () => null })

  const headers = {
    ...(options.headers || {}),
    ...(token.value ? { Authorization: `Bearer ${token.value}` } : {})
  }

  return useFetch<T>(url, {
    baseURL: config.public.apiBase,
    ...options,
    headers
  })
}

export async function apiRequest<T>(url: string, options: Record<string, any> = {}) {
  const config = useRuntimeConfig()
  const token = useCookie<string | null>('blog_token', { default: () => null })

  const headers = {
    ...(options.headers || {}),
    ...(token.value ? { Authorization: `Bearer ${token.value}` } : {})
  }

  return await $fetch<T>(url, {
    baseURL: config.public.apiBase,
    ...options,
    headers
  })
}
