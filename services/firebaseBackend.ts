import { initializeApp, getApps } from 'firebase/app'
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signOut, sendPasswordResetEmail,
} from 'firebase/auth'
import {
  getFirestore, doc, getDoc, setDoc, deleteDoc, collection, query, where, getDocs,
} from 'firebase/firestore'
import type { FirebaseOptions } from 'firebase/app'
import type { UserBackend, AuthUser } from '~/types/backend'

export const createFirebaseBackend = (options: FirebaseOptions): UserBackend => {
  const app = getApps()[0] ?? initializeApp(options)
  const auth = getAuth(app)
  const fs = getFirestore(app)
  const toUser = (u: { uid: string; email: string | null }): AuthUser => ({ uid: u.uid, email: u.email ?? '' })

  return {
    mode: 'firebase',
    onAuthChange: (cb) => onAuthStateChanged(auth, (u) => cb(u ? toUser(u) : null)),
    signIn: async (email, password) => toUser((await signInWithEmailAndPassword(auth, email, password)).user),
    signUp: async (email, password) => toUser((await createUserWithEmailAndPassword(auth, email, password)).user),
    signOut: () => signOut(auth),
    resetPassword: (email) => sendPasswordResetEmail(auth, email),
    getDoc: async <T>(col: string, id: string) => {
      const snap = await getDoc(doc(fs, col, id))
      return snap.exists() ? (snap.data() as T) : null
    },
    setDoc: async (col, id, data) => { await setDoc(doc(fs, col, id), data) },
    deleteDoc: async (col, id) => { await deleteDoc(doc(fs, col, id)) },
    listWhere: async <T>(col: string, field: string, value: string) => {
      const snap = await getDocs(query(collection(fs, col), where(field, '==', value)))
      return snap.docs.map((d) => d.data() as T)
    },
  }
}
