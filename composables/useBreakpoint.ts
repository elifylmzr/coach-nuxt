/** Mobil / tablet / masaüstü kırılımları (CSS ile aynı değerler: 768, 1024) */
export const useBreakpoint = () => {
  const width = ref(1280) // SSR varsayılanı masaüstü
  const update = (): void => { width.value = window.innerWidth }
  onMounted(() => { update(); window.addEventListener('resize', update, { passive: true }) })
  onBeforeUnmount(() => window.removeEventListener('resize', update))
  return {
    width,
    isMobile: computed(() => width.value < 768),
    isTablet: computed(() => width.value >= 768 && width.value < 1024),
    isDesktop: computed(() => width.value >= 1024),
  }
}
