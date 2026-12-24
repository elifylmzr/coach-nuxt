import type { User } from './index'

/** Firestore koleksiyon adları (en az 4 zorunlu; 6 kullanılıyor) */
export type CollectionName = 'users' | 'carts' | 'favorites' | 'addresses' | 'orders' | 'reviews'

export interface AuthUser { uid: string; email: string }

/**
 * Kullanıcıya özel veri katmanının sözleşmesi.
 * İki uygulaması var: services/firebaseBackend.ts (gerçek) ve services/demoBackend.ts (.env yoksa).
 */
export interface UserBackend {
  mode: 'firebase' | 'demo'
  onAuthChange(cb: (user: AuthUser | null) => void): () => void
  signIn(email: string, password: string): Promise<AuthUser>
  signUp(email: string, password: string): Promise<AuthUser>
  signOut(): Promise<void>
  resetPassword(email: string): Promise<void>
  getDoc<T>(col: CollectionName, id: string): Promise<T | null>
  setDoc<T extends object>(col: CollectionName, id: string, data: T): Promise<void>
  deleteDoc(col: CollectionName, id: string): Promise<void>
  /** `field == value` sorgusu (ör. orders where userId == uid) */
  listWhere<T>(col: CollectionName, field: string, value: string): Promise<T[]>
}

export type ProfileDoc = User
