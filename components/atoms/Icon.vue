<script setup lang="ts">
/** Atom: satır içi SVG ikon seti (harici ikon paketi yok) */
import type { IconName } from '~/types'
withDefaults(defineProps<{ name: IconName; size?: number; label?: string }>(), { size: 20, label: undefined })
const paths: Record<IconName, string> = {
  search: 'M10.5 3a7.5 7.5 0 015.9 12.1l4.8 4.8-1.1 1.1-4.8-4.8A7.5 7.5 0 1110.5 3zm0 1.5a6 6 0 100 12 6 6 0 000-12z',
  bag: 'M6 7V6a6 6 0 0112 0v1h3v15H3V7h3zm1.5 0h9V6a4.5 4.5 0 00-9 0v1zM4.5 8.5v12h15v-12h-15z',
  user: 'M12 3a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 1.5a3 3 0 100 6 3 3 0 000-6zM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7h-1.5c0-3.4-2.9-5.5-6.5-5.5S5.5 17.6 5.5 21H4z',
  heart: 'M12 20.5l-1-.9C5.4 14.6 2.5 12 2.5 8.6A4.6 4.6 0 017.1 4c1.9 0 3.6 1 4.9 2.5C13.3 5 15 4 16.9 4a4.6 4.6 0 014.6 4.6c0 3.4-2.9 6-8.5 11l-1 .9zM7.1 5.5A3.1 3.1 0 004 8.6c0 2.7 2.7 5.1 8 9.9 5.3-4.8 8-7.2 8-9.9a3.1 3.1 0 00-3.1-3.1c-1.7 0-3.2 1-4.2 2.6h-1.4c-1-1.6-2.5-2.6-4.2-2.6z',
  'heart-filled': 'M12 20.5l-1-.9C5.4 14.6 2.5 12 2.5 8.6A4.6 4.6 0 017.1 4c1.9 0 3.6 1 4.9 2.5C13.3 5 15 4 16.9 4a4.6 4.6 0 014.6 4.6c0 3.4-2.9 6-8.5 11l-1 .9z',
  menu: 'M3 6h18v1.5H3V6zm0 5.25h18v1.5H3v-1.5zm0 5.25h18V18H3v-1.5z',
  close: 'M5.6 4.5L12 10.9l6.4-6.4 1.1 1.1-6.4 6.4 6.4 6.4-1.1 1.1-6.4-6.4-6.4 6.4-1.1-1.1 6.4-6.4-6.4-6.4z',
  'chevron-right': 'M9 5l7 7-7 7-1.1-1.1 5.9-5.9-5.9-5.9z',
  'chevron-left': 'M15 5l-7 7 7 7 1.1-1.1-5.9-5.9 5.9-5.9z',
  'chevron-down': 'M5 9l7 7 7-7-1.1-1.1-5.9 5.9-5.9-5.9z',
  plus: 'M11.25 4h1.5v7.25H20v1.5h-7.25V20h-1.5v-7.25H4v-1.5h7.25z',
  minus: 'M4 11.25h16v1.5H4z',
  filter: 'M3 6h11v1.5H3zm14 0h4v1.5h-4zM3 16.5h4V18H3zm7 0h11V18H10zM14 4.5h1.5v4.5H14zM7 15h1.5v4.5H7z',
  check: 'M9.5 16.2l-4-4 1.1-1.1 2.9 2.9 7.9-7.9 1.1 1.1z',
  pin: 'M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7zm0 4.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',
  eye: 'M12 5c5 0 9 4.5 10 7-1 2.5-5 7-10 7S3 14.5 2 12c1-2.5 5-7 10-7zm0 1.5c-4 0-7.3 3.4-8.4 5.5 1.1 2.1 4.4 5.5 8.4 5.5s7.3-3.4 8.4-5.5c-1.1-2.1-4.4-5.5-8.4-5.5zM12 9a3 3 0 110 6 3 3 0 010-6z',
  trash: 'M9 3h6v1.5h5V6H4V4.5h5V3zM5.5 7.5H7l.9 12h8.2l.9-12h1.5l-1 13.5H6.5z',
  truck: 'M2 5h12v3h4l4 4.5V17h-2a2.5 2.5 0 01-5 0H9a2.5 2.5 0 01-5 0H2V5zm1.5 1.5v9h.8a2.5 2.5 0 014.4 0h3.8V6.5h-9zm10.5 3v6h.8a2.5 2.5 0 014.4 0h.3v-2.6l-3.2-3.4H14zM6.5 16a1 1 0 100 2 1 1 0 000-2zm11 0a1 1 0 100 2 1 1 0 000-2z',
  info: 'M12 2a10 10 0 110 20 10 10 0 010-20zm0 1.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM11.25 10h1.5v7h-1.5zm0-3h1.5v1.5h-1.5z',
}
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="currentColor" :role="label ? 'img' : undefined" :aria-label="label" :aria-hidden="label ? undefined : 'true'">
    <path :d="paths[name]" />
  </svg>
</template>
