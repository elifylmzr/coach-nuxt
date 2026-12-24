/** Kimlik doğrulama işlemleri + Firebase hata kodlarını kullanıcı dostu mesaja çevirme */
const messages: Record<string, string> = {
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/wrong-password': 'Email or password is incorrect.',
  'auth/user-not-found': 'We could not find an account with that email.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Please choose a stronger password.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
}

export const friendlyAuthError = (e: unknown): string => {
  const code = typeof e === 'object' && e !== null && 'code' in e ? String((e as { code: unknown }).code) : ''
  return messages[code] ?? 'Something went wrong. Please try again.'
}

export const useAuth = () => {
  const auth = useAuthStore()
  const ui = useUiStore()
  const toast = useToast()

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      await auth.signIn(email, password)
      toast.success('Welcome back!')
      return true
    } catch (e) { toast.error(friendlyAuthError(e)); return false }
  }
  const logout = async (): Promise<void> => {
    await auth.signOut()
    toast.show('You have been signed out.')
    await navigateTo('/')
  }
  /** Giriş sonrası middleware'in kaydettiği sayfaya dön */
  const redirectAfterLogin = async (): Promise<void> => {
    const to = ui.afterLoginRedirect ?? '/account'
    ui.afterLoginRedirect = null
    await navigateTo(to)
  }
  return { auth, login, logout, redirectAfterLogin }
}
