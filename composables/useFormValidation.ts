import type { ValidationRule } from '~/types'

/**
 * Basit, tipli form doğrulama.
 * const { values, errors, validate, touch } = useFormValidation({ email: '' }, { email: [required('Email'), email] })
 */
export const useFormValidation = <K extends string>(initial: Record<K, string>, rules: Partial<Record<K, ValidationRule[]>>) => {
  const values = reactive<Record<string, string>>({ ...initial }) as Record<K, string>
  const errors = reactive<Record<string, string>>({}) as Record<K, string>
  const touched = reactive<Record<string, boolean>>({}) as Record<K, boolean>
  const keys = Object.keys(initial) as K[]

  const validateField = (key: K): boolean => {
    for (const rule of rules[key] ?? []) {
      const r = rule(values[key])
      if (r !== true) { errors[key] = r; return false }
    }
    errors[key] = ''
    return true
  }
  const touch = (key: K): void => { touched[key] = true; validateField(key) }
  /** Tüm alanları doğrular; ilk hatalı alana odaklanmak için anahtarını döndürür */
  const validate = (): boolean => {
    let ok = true
    for (const k of keys) { touched[k] = true; if (!validateField(k)) ok = false }
    return ok
  }
  const reset = (next?: Partial<Record<K, string>>): void => {
    for (const k of keys) { values[k] = next?.[k] ?? initial[k]; errors[k] = ''; touched[k] = false }
  }
  // Dokunulmuş alanlar yazarken yeniden doğrulanır
  watch(() => ({ ...values }), () => { for (const k of keys) if (touched[k]) validateField(k) })

  return { values, errors, touched, validate, touch, reset }
}
