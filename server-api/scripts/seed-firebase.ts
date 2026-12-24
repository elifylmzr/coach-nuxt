/**
 * Firebase'e test kullanıcısı + örnek sipariş ekler (gereksinim: en az 1 test kullanıcısı ve örnek sipariş).
 * Kullanım: .env dosyasını doldurun, ardından  npm run firebase:seed
 * Not: Firebase Console'da Authentication → Email/Password açık olmalı ve firestore.rules yüklenmiş olmalı.
 */
import { initializeApp } from 'firebase/app'
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { getFirestore, doc, setDoc, getDocs, collection, query, where } from 'firebase/firestore'
import type { Order, User } from '../../types/index'

const env = (k: string): string => {
  const v = process.env[k]
  if (!v) throw new Error(`Missing ${k} in .env`)
  return v
}
const app = initializeApp({
  apiKey: env('NUXT_PUBLIC_FIREBASE_API_KEY'), authDomain: env('NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN'),
  projectId: env('NUXT_PUBLIC_FIREBASE_PROJECT_ID'), appId: env('NUXT_PUBLIC_FIREBASE_APP_ID'),
})
const auth = getAuth(app)
const db = getFirestore(app)
const email = 'demo@coach.test'
const password = env('SEED_USER_PASSWORD')

const cred = await createUserWithEmailAndPassword(auth, email, password).catch(() => signInWithEmailAndPassword(auth, email, password))
const uid = cred.user.uid
const user: User = { uid, email, firstName: 'Demo', lastName: 'User', phone: '07700 900123', marketingOptIn: false, createdAt: new Date().toISOString() }
await setDoc(doc(db, 'users', uid), user)
const order: Order = {
  id: 'ORD-DEMO01', userId: uid, email, status: 'delivered', createdAt: '2026-11-15T12:30:00.000Z',
  items: [{ productId: 'tabby-shoulder-bag-26-ch857', variantId: 'ch857-brass-black', name: 'Tabby Shoulder Bag 26', colorName: 'Brass/Black', price: 47500, quantity: 1, image: '/images/products/tabby26-black-0.jpg', art: { shape: 'shoulder', color: '#1b1b1b', accent: '#c9a14a' } }],
  address: { firstName: 'Demo', lastName: 'User', line1: '10 Example Road', line2: '', city: 'London', postcode: 'SW1A 1AA', country: 'United Kingdom', phone: '07700 900123' },
  shippingMethodId: 'standard', payment: { method: 'card', cardHolder: 'Demo User', cardLast4: '4242' },
  totals: { subtotal: 47500, discount: 0, shipping: 0, total: 47500 }, promoCode: null,
}
// Kurallar gereği sipariş sonradan değiştirilemez; betik ikinci kez çalışırsa mevcut siparişe dokunma
const mine = await getDocs(query(collection(db, 'orders'), where('userId', '==', uid)))
if (!mine.docs.some((d) => d.id === order.id)) await setDoc(doc(db, 'orders', order.id), order)
console.log(`Seeded user ${email} (${uid}) and order ${order.id}`)
process.exit(0)
