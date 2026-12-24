import type { ToastKind } from '~/types'

export const useToast = () => {
  const ui = useUiStore()
  return {
    show: (message: string, kind: ToastKind = 'info') => ui.toast(message, kind),
    success: (message: string) => ui.toast(message, 'success'),
    error: (message: string) => ui.toast(message, 'error', 5000),
  }
}
