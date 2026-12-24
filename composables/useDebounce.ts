import type { Ref } from 'vue'

/** Bir ref'in değerini `delay` ms gecikmeyle yansıtır (arama önerileri için) */
export const useDebounce = <T>(source: Ref<T>, delay = 250): Ref<T> => {
  const out = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined
  watch(source, (v) => {
    clearTimeout(timer)
    timer = setTimeout(() => { out.value = v }, delay)
  })
  onScopeDispose(() => clearTimeout(timer))
  return out
}
