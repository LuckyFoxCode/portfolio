import { describe, expect, it } from 'vitest';
import { contactSchema, createContactSchema } from '#shared/schemas/contact';

const validPayload = {
  name: 'Serhii',
  email: 'serhii@example.com',
  message: 'Hello! I would like to discuss a frontend role.',
};

describe('contactSchema', () => {
  it('accepts a valid payload and trims surrounding whitespace', () => {
    const result = contactSchema.safeParse({
      name: '  Serhii  ',
      email: '  serhii@example.com  ',
      message: '  Hello! I would like to discuss a frontend role.  ',
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual(validPayload);
    }
  });

  describe('name', () => {
    it('rejects whitespace-only or too short names', () => {
      expect(contactSchema.safeParse({ ...validPayload, name: '   ' }).success).toBe(false);
      expect(contactSchema.safeParse({ ...validPayload, name: 'A' }).success).toBe(false);
    });

    it('accepts boundary lengths (2 and 100 chars) and rejects 101 chars', () => {
      expect(contactSchema.safeParse({ ...validPayload, name: 'Al' }).success).toBe(true);
      expect(contactSchema.safeParse({ ...validPayload, name: 'a'.repeat(100) }).success).toBe(
        true,
      );
      expect(contactSchema.safeParse({ ...validPayload, name: 'a'.repeat(101) }).success).toBe(
        false,
      );
    });
  });

  describe('email', () => {
    it('rejects invalid email formats', () => {
      expect(contactSchema.safeParse({ ...validPayload, email: 'not-an-email' }).success).toBe(
        false,
      );
      expect(contactSchema.safeParse({ ...validPayload, email: 'user@' }).success).toBe(false);
      expect(contactSchema.safeParse({ ...validPayload, email: '' }).success).toBe(false);
    });
  });

  describe('message', () => {
    it('rejects messages shorter than 10 characters after trimming', () => {
      expect(contactSchema.safeParse({ ...validPayload, message: '   short   ' }).success).toBe(
        false,
      );
      expect(contactSchema.safeParse({ ...validPayload, message: '123456789' }).success).toBe(
        false,
      );
    });

    it('accepts boundary lengths (10 and 2000 chars) and rejects 2001 chars', () => {
      expect(contactSchema.safeParse({ ...validPayload, message: '1234567890' }).success).toBe(
        true,
      );
      expect(contactSchema.safeParse({ ...validPayload, message: 'a'.repeat(2000) }).success).toBe(
        true,
      );
      expect(contactSchema.safeParse({ ...validPayload, message: 'a'.repeat(2001) }).success).toBe(
        false,
      );
    });
  });

  it('rejects missing fields or wrong types', () => {
    expect(contactSchema.safeParse({}).success).toBe(false);
    expect(contactSchema.safeParse({ ...validPayload, name: 123 }).success).toBe(false);
  });

  it('accepts an optional honeypot website field', () => {
    expect(contactSchema.safeParse({ ...validPayload, website: '' }).success).toBe(true);
    expect(
      contactSchema.safeParse({ ...validPayload, website: 'https://spam.example' }).success,
    ).toBe(true);
  });

  it('supports custom localized validation messages via createContactSchema', () => {
    const ukSchema = createContactSchema({
      nameMin: 'Мінімум 2 символи',
      emailInvalid: 'Некоректний email',
      messageMin: 'Мінімум 10 символів',
    });

    const result = ukSchema.safeParse({
      name: 'A',
      email: 'bad',
      message: 'short',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const messages = result.error.issues.map((issue) => issue.message);
      expect(messages).toContain('Мінімум 2 символи');
      expect(messages).toContain('Некоректний email');
      expect(messages).toContain('Мінімум 10 символів');
    }
  });
});
