import { defineConfig } from 'vitest/config'

// Saf TypeScript fonksiyonları için birim testleri (bonus kriteri)
export default defineConfig({ test: { include: ['tests/**/*.test.ts'], environment: 'node' } })
