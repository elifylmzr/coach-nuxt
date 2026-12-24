import { defineStore } from 'pinia'
import type { DrawerName, ModalName, Toast, ToastKind, Address } from '~/types'

/** Modal, çekmece ve bildirim (toast) durumu — tek bir yerden yönetilir */
export const useUiStore = defineStore('ui', () => {
  const modal = ref<ModalName>(null)
  const drawer = ref<DrawerName>(null)
  const toasts = ref<Toast[]>([])
  const quickViewId = ref<string | null>(null)
  const editingAddress = ref<Address | null>(null)
  const afterLoginRedirect = ref<string | null>(null)
  let nextId = 1

  const openModal = (name: Exclude<ModalName, null>): void => { drawer.value = null; modal.value = name }
  const closeModal = (): void => { modal.value = null; quickViewId.value = null; editingAddress.value = null }
  const openDrawer = (name: Exclude<DrawerName, null>): void => { modal.value = null; drawer.value = name }
  const closeDrawer = (): void => { drawer.value = null }
  const openQuickView = (id: string): void => { quickViewId.value = id; openModal('quickView') }
  const openAddress = (addr: Address | null): void => { editingAddress.value = addr; openModal('address') }

  const toast = (message: string, kind: ToastKind = 'info', ms = 3500): void => {
    const id = nextId++
    toasts.value.push({ id, kind, message })
    if (import.meta.client) setTimeout(() => dismiss(id), ms)
  }
  const dismiss = (id: number): void => { toasts.value = toasts.value.filter((t) => t.id !== id) }

  return { modal, drawer, toasts, quickViewId, editingAddress, afterLoginRedirect, openModal, closeModal, openDrawer, closeDrawer, openQuickView, openAddress, toast, dismiss }
})
