import type { ApiResponse } from '~/types'

type QueryValue = string | number | boolean | undefined | null

/**
 * Express katalog API'sine tipli istek. SSR'da sunucu adresi, tarayıcıda public adres kullanılır.
 * Başarısız yanıtta Nuxt hatası (createError) fırlatılır; sayfalar bunu error/empty durumuna çevirir.
 */
export const apiFetch = async <T>(path: string, query?: Record<string, QueryValue>): Promise<T> => {
  const cfg = useRuntimeConfig()
  const base = import.meta.server ? cfg.apiBase : cfg.public.apiBase
  const clean = Object.fromEntries(Object.entries(query ?? {}).filter(([, v]) => v !== undefined && v !== null && v !== '' && v !== false))
  let res: ApiResponse<T>
  try {
    res = await $fetch<ApiResponse<T>>(path, { baseURL: base, query: clean, ignoreResponseError: true })
  } catch {
    throw createError({ statusCode: 503, statusMessage: 'Catalog API is not reachable. Is `npm run api` running?' })
  }
  if (!res.ok) throw createError({ statusCode: res.error.status, statusMessage: res.error.message })
  return res.data
}
