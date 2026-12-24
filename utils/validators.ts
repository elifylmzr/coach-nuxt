import type { ValidationRule } from '~/types'

export const required = (label: string): ValidationRule => (v) => v.trim() !== '' || `${label} is required`
export const email: ValidationRule = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email address'
export const minLength = (n: number, label: string): ValidationRule => (v) => v.length >= n || `${label} must be at least ${n} characters`
export const strongPassword: ValidationRule = (v) =>
  (/[A-Z]/.test(v) && /[a-z]/.test(v) && /\d/.test(v)) || 'Use upper- and lower-case letters and a number'
export const ukPostcode: ValidationRule = (v) =>
  /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i.test(v.trim()) || 'Enter a valid UK postcode (e.g. SW1A 1AA)'
export const ukPhone: ValidationRule = (v) => /^(\+44\s?|0)\d[\d\s]{8,12}$/.test(v.trim()) || 'Enter a valid UK phone number'
/** Luhn algoritması — gerçek ödeme yapılmaz, yalnızca biçim kontrolü */
export const cardNumber: ValidationRule = (v) => {
  const d = v.replace(/\s+/g, '')
  if (!/^\d{13,19}$/.test(d)) return 'Enter a valid card number'
  let sum = 0
  for (let i = 0; i < d.length; i++) {
    let n = Number(d[d.length - 1 - i])
    if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9 }
    sum += n
  }
  return sum % 10 === 0 || 'Card number is not valid'
}
export const expiry: ValidationRule = (v) => {
  const m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v.trim())
  if (!m) return 'Use MM/YY'
  const exp = new Date(2000 + Number(m[2]), Number(m[1]), 1)
  return exp > new Date() || 'Card has expired'
}
export const cvc: ValidationRule = (v) => /^\d{3,4}$/.test(v.trim()) || 'Enter the 3 or 4 digit code'
export const sameAs = (other: () => string, label: string): ValidationRule => (v) => v === other() || `${label} does not match`
