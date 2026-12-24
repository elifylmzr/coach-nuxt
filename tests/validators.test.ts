import { describe, it, expect } from 'vitest'
import { cardNumber, ukPostcode, email, strongPassword } from '../utils/validators'

describe('validators', () => {
  it('accepts a Luhn-valid test card and rejects an invalid one', () => {
    expect(cardNumber('4242 4242 4242 4242')).toBe(true)
    expect(cardNumber('4242 4242 4242 4241')).toBeTypeOf('string')
  })
  it('validates UK postcodes', () => {
    expect(ukPostcode('SW1A 1AA')).toBe(true)
    expect(ukPostcode('12345')).toBeTypeOf('string')
  })
  it('validates email and password strength', () => {
    expect(email('a@b.co')).toBe(true)
    expect(email('nope')).toBeTypeOf('string')
    expect(strongPassword('Secret123')).toBe(true)
    expect(strongPassword('secret')).toBeTypeOf('string')
  })
})
