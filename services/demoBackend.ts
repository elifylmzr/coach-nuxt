/**
 * Firebase yapılandırması yokken kullanılan, tarayıcıda (localStorage) çalışan sahte arka uç.
 * Firestore'daki koleksiyon/belge yapısını birebir taklit eder; böylece store'lar iki modda da aynı kodu kullanır.
 * Parolalar düz metin saklanmaz; SHA-256 özeti tutulur (yine de yalnızca demo içindir).
 */
import type { UserBackend, AuthUser, CollectionName } from '~/types/backend'

const KEY = 'coach-demo-db'
type Table = Record<string, Record<string, unknown>>
interface DemoDb { accounts: Record<string, { uid: string; hash: string }>; session: string | null; data: Partial<Record<CollectionName, Table>> }

const read = (): DemoDb => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as DemoDb
  } catch { /* bozuk veri → sıfırla */ }
  return { accounts: {}, session: null, data: {} }
}
const write = (db: DemoDb): void => localStorage.setItem(KEY, JSON.stringify(db))
const hash = async (s: string): Promise<string> => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}
const fail = (code: string): never => { throw Object.assign(new Error(code), { code }) }

export const createDemoBackend = (): UserBackend => {
  const listeners = new Set<(u: AuthUser | null) => void>()
  const current = (): AuthUser | null => {
    const db = read()
    if (!db.session) return null
    const entry = Object.entries(db.accounts).find(([, a]) => a.uid === db.session)
    return entry ? { uid: entry[1].uid, email: entry[0] } : null
  }
  const emit = (): void => { const u = current(); listeners.forEach((l) => l(u)) }

  // Test kullanıcısı + örnek sipariş (gereksinim: en az 1 test kullanıcısı ve örnek sipariş)
  const ensureSeed = async (): Promise<void> => {
    const db = read()
    if (db.accounts['demo@coach.test']) return
    const uid = 'demo-user-1'
    db.accounts['demo@coach.test'] = { uid, hash: await hash('Demo1234') }
    db.data.users = { ...db.data.users, [uid]: { uid, email: 'demo@coach.test', firstName: 'Demo', lastName: 'User', phone: '07700 900123', marketingOptIn: false, createdAt: '2026-11-01T10:00:00.000Z' } }
    db.data.orders = { ...db.data.orders, 'ORD-DEMO01': {
      id: 'ORD-DEMO01', userId: uid, email: 'demo@coach.test', status: 'delivered', createdAt: '2026-11-15T12:30:00.000Z',
      items: [{ productId: 'tabby-shoulder-bag-26-ch857', variantId: 'ch857-brass-black', name: 'Tabby Shoulder Bag 26', colorName: 'Brass/Black', price: 47500, quantity: 1, image: '/images/products/tabby26-black-0.jpg', art: { shape: 'shoulder', color: '#1b1b1b', accent: '#c9a14a' } }],
      address: { firstName: 'Demo', lastName: 'User', line1: '10 Example Road', line2: '', city: 'London', postcode: 'SW1A 1AA', country: 'United Kingdom', phone: '07700 900123' },
      shippingMethodId: 'standard', payment: { method: 'card', cardHolder: 'Demo User', cardLast4: '4242' },
      totals: { subtotal: 47500, discount: 0, shipping: 0, total: 47500 }, promoCode: null,
    } }
    write(db)
  }

  return {
    mode: 'demo',
    onAuthChange: (cb) => {
      listeners.add(cb)
      void ensureSeed().then(() => cb(current()))
      return () => listeners.delete(cb)
    },
    signIn: async (email, password) => {
      await ensureSeed()
      const db = read()
      const acc = db.accounts[email.toLowerCase()]
      if (!acc || acc.hash !== (await hash(password))) fail('auth/invalid-credential')
      db.session = (acc as { uid: string }).uid
      write(db); emit()
      return { uid: db.session, email: email.toLowerCase() }
    },
    signUp: async (email, password) => {
      const db = read()
      const key = email.toLowerCase()
      if (db.accounts[key]) fail('auth/email-already-in-use')
      const uid = `u-${Date.now().toString(36)}`
      db.accounts[key] = { uid, hash: await hash(password) }
      db.session = uid
      write(db); emit()
      return { uid, email: key }
    },
    signOut: async () => { const db = read(); db.session = null; write(db); emit() },
    resetPassword: async (email) => { if (!read().accounts[email.toLowerCase()]) fail('auth/user-not-found') },
    getDoc: async <T>(col: CollectionName, id: string) => (read().data[col]?.[id] as T | undefined) ?? null,
    setDoc: async (col, id, data) => { const db = read(); db.data[col] = { ...db.data[col], [id]: { ...data } as Record<string, unknown> }; write(db) },
    deleteDoc: async (col, id) => { const db = read(); const t = db.data[col]; if (t) delete t[id]; write(db) },
    listWhere: async <T>(col: CollectionName, field: string, value: string) =>
      Object.values(read().data[col] ?? {}).filter((d) => (d as Record<string, unknown>)[field] === value) as T[],
  }
}
