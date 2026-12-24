import type { UserBackend } from '~/types/backend'

/** Firebase/demo arka ucuna erişim (yalnızca istemcide) */
export const useBackend = (): UserBackend | null => {
  if (import.meta.server) return null
  return (useNuxtApp().$backend as UserBackend | undefined) ?? null
}
