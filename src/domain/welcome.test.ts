import { describe, expect, it } from 'vitest'
import { createEmptyWelcomeForm, isPhone, validateWelcomeForm } from './welcome'

const filled = { ...createEmptyWelcomeForm(), fullName: 'נועה לוי', phone: '050-123 4567', consent: true }

describe('isPhone', () => {
  it('accepts Israeli mobile and landline numbers, with spaces or dashes', () => {
    expect(isPhone('0501234567')).toBe(true)
    expect(isPhone('050-123 4567')).toBe(true)
    expect(isPhone('04-6901234')).toBe(true)
  })

  it('rejects numbers that are too short or do not start with 0', () => {
    expect(isPhone('12345')).toBe(false)
    expect(isPhone('5012345678')).toBe(false)
  })
})

describe('validateWelcomeForm', () => {
  it('accepts a filled form, with or without an email', () => {
    expect(validateWelcomeForm(filled)).toEqual({})
    expect(validateWelcomeForm({ ...filled, email: 'noa@example.com' })).toEqual({})
  })

  it('requires a name, a phone number and consent', () => {
    expect(validateWelcomeForm(createEmptyWelcomeForm())).toEqual({ fullName: 'required', phone: 'required', consent: 'required' })
  })

  it('never sends without explicit consent', () => {
    expect(validateWelcomeForm({ ...filled, consent: false }).consent).toBe('required')
  })

  it('reports an invalid phone number or email', () => {
    expect(validateWelcomeForm({ ...filled, phone: '123' }).phone).toBe('invalid')
    expect(validateWelcomeForm({ ...filled, email: 'not-an-email' }).email).toBe('invalid')
  })
})
