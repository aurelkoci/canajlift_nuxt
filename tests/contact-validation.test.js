import { describe, expect, test } from 'bun:test'
import sq from '../i18n/locales/sq.json'
import en from '../i18n/locales/en.json'
import { createContactFormSchema } from '../shared/utils/contactValidation'

const valid = {
  name: 'Test User',
  phone: '+355 69 123 4567',
  email: 'test@example.com',
  subject: 'Ashensor Makinash',
  message: 'Test message',
}

describe('contact form validation', () => {
  test('accepts and normalizes valid contact details', () => {
    const schema = createContactFormSchema(sq.contactForm.form.validation)
    const result = schema.parse({ ...valid, name: '  Test User  ', email: ' TEST@example.com ' })
    expect(result.name).toBe('Test User')
    expect(result.email).toBe('test@example.com')
  })

  test('rejects invalid fields with messages in the selected language', () => {
    for (const locale of [sq, en]) {
      const messages = locale.contactForm.form.validation
      const schema = createContactFormSchema(messages)
      const result = schema.safeParse({ name: 'A', phone: '123-abc', email: 'invalid', subject: '', message: 'short' })
      expect(result.success).toBe(false)
      if (result.success) throw new Error('Expected invalid contact details')
      expect(result.error.issues.map(issue => issue.message)).toEqual(expect.arrayContaining([
        messages.nameMin, messages.phoneInvalid, messages.emailInvalid, messages.subject, messages.messageMin,
      ]))
    }
  })

  test('enforces the server limits for phone and message', () => {
    const messages = sq.contactForm.form.validation
    const schema = createContactFormSchema(messages)
    expect(schema.safeParse({ ...valid, phone: '123456' }).success).toBe(false)
    expect(schema.safeParse({ ...valid, phone: '1234567' }).success).toBe(true)
    expect(schema.safeParse({ ...valid, phone: '1'.repeat(21) }).success).toBe(false)
    expect(schema.safeParse({ ...valid, message: 'a'.repeat(9) }).success).toBe(false)
    expect(schema.safeParse({ ...valid, message: 'a'.repeat(2000) }).success).toBe(true)
    expect(schema.safeParse({ ...valid, message: 'a'.repeat(2001) }).success).toBe(false)
  })
})
