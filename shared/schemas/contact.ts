import { z } from 'zod';

export interface ContactValidationMessages {
  nameMin: string;
  nameMax: string;
  emailInvalid: string;
  messageMin: string;
  messageMax: string;
}

export const DEFAULT_CONTACT_VALIDATION_MESSAGES: ContactValidationMessages = {
  nameMin: 'Name must be at least 2 characters.',
  nameMax: 'Name must be at most 100 characters.',
  emailInvalid: 'Please enter a valid email address.',
  messageMin: 'Message must be at least 10 characters.',
  messageMax: 'Message must be at most 2000 characters.',
};

export function createContactSchema(messages?: Partial<ContactValidationMessages>) {
  const m = {
    ...DEFAULT_CONTACT_VALIDATION_MESSAGES,
    ...messages,
  };

  return z.object({
    name: z.string().trim().min(2, m.nameMin).max(100, m.nameMax),
    email: z.string().trim().pipe(z.email(m.emailInvalid)),
    message: z.string().trim().min(10, m.messageMin).max(2000, m.messageMax),
    website: z.string().optional(),
  });
}

export const contactSchema = createContactSchema();

export type ContactInput = z.infer<typeof contactSchema>;
