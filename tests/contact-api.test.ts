import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { contactRateLimiter } from '../server/utils/rate-limit';

interface HttpError extends Error {
  statusCode: number;
  statusMessage: string;
}

const mockReadBody = vi.fn();
const mockGetRequestIP = vi.fn();
const mockSetResponseHeader = vi.fn();
const mockUseRuntimeConfig = vi.fn();
const mockFetch = vi.fn();
const mockCreateError = vi.fn(
  ({ statusCode, statusMessage }: { statusCode: number; statusMessage: string }): HttpError => {
    const error = new Error(statusMessage) as HttpError;
    error.statusCode = statusCode;
    error.statusMessage = statusMessage;
    return error;
  },
);

vi.stubGlobal('defineEventHandler', (handler: (event: unknown) => Promise<unknown>) => handler);
vi.stubGlobal('readBody', mockReadBody);
vi.stubGlobal('getRequestIP', mockGetRequestIP);
vi.stubGlobal('setResponseHeader', mockSetResponseHeader);
vi.stubGlobal('useRuntimeConfig', mockUseRuntimeConfig);
vi.stubGlobal('$fetch', mockFetch);
vi.stubGlobal('createError', mockCreateError);
vi.stubGlobal('contactRateLimiter', contactRateLimiter);

const { default: contactHandler } = await import('../server/api/contact.post');

const validPayload = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  message: 'Hello, we have an open Junior Frontend Developer role.',
  website: '',
};

const fakeEvent = { node: {} };

describe('POST /api/contact', () => {
  beforeEach(() => {
    contactRateLimiter.reset();
    vi.clearAllMocks();
    mockGetRequestIP.mockReturnValue('203.0.113.10');
    mockUseRuntimeConfig.mockReturnValue({
      resendApiKey: 're_test_key',
      contactEmailFrom: 'Portfolio <hello@luckyfoxcode.dev>',
      contactEmailTo: 'owner@luckyfoxcode.dev',
    });
    mockFetch.mockResolvedValue({ id: 'email_123' });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('silently returns ok without sending email when honeypot is filled', async () => {
    mockReadBody.mockResolvedValue({
      ...validPayload,
      website: 'https://spam.example.com',
    });

    const result = await contactHandler(fakeEvent as never);

    expect(result).toEqual({ ok: true });
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('returns 429 and sets Retry-After when rate limit is exceeded', async () => {
    mockReadBody.mockResolvedValue(validPayload);

    for (let i = 0; i < 5; i++) {
      await contactHandler(fakeEvent as never);
    }

    mockFetch.mockClear();

    await expect(contactHandler(fakeEvent as never)).rejects.toMatchObject({
      statusCode: 429,
    });
    expect(mockSetResponseHeader).toHaveBeenCalledWith(
      fakeEvent,
      'Retry-After',
      expect.any(Number),
    );
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('returns 400 when payload fails Zod validation', async () => {
    mockReadBody.mockResolvedValue({
      name: 'J',
      email: 'not-an-email',
      message: 'short',
    });

    await expect(contactHandler(fakeEvent as never)).rejects.toMatchObject({
      statusCode: 400,
    });
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('returns 500 when Resend runtimeConfig is missing', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockReadBody.mockResolvedValue(validPayload);
    mockUseRuntimeConfig.mockReturnValue({
      resendApiKey: '',
      contactEmailFrom: 'Portfolio <onboarding@resend.dev>',
      contactEmailTo: '',
    });

    await expect(contactHandler(fakeEvent as never)).rejects.toMatchObject({
      statusCode: 500,
    });
    expect(mockFetch).not.toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalled();
  });

  it('returns 502 when Resend API request fails', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockReadBody.mockResolvedValue(validPayload);
    mockFetch.mockRejectedValue(new Error('Resend 503'));

    await expect(contactHandler(fakeEvent as never)).rejects.toMatchObject({
      statusCode: 502,
    });
    expect(consoleSpy).toHaveBeenCalled();
  });

  it('sends email via Resend and returns ok for valid payload', async () => {
    mockReadBody.mockResolvedValue(validPayload);

    const result = await contactHandler(fakeEvent as never);

    expect(result).toEqual({ ok: true });
    expect(mockFetch).toHaveBeenCalledWith(
      'https://api.resend.com/emails',
      expect.objectContaining({
        method: 'POST',
        headers: {
          Authorization: 'Bearer re_test_key',
        },
        body: expect.objectContaining({
          from: 'Portfolio <hello@luckyfoxcode.dev>',
          to: ['owner@luckyfoxcode.dev'],
          reply_to: 'jane@example.com',
          subject: 'Portfolio contact from Jane Doe',
        }),
      }),
    );
  });

  it('strips CR/LF characters from sender name in email subject', async () => {
    mockReadBody.mockResolvedValue({
      ...validPayload,
      name: 'Jane\r\nBcc: attacker@example.com',
    });

    await contactHandler(fakeEvent as never);

    expect(mockFetch).toHaveBeenCalledWith(
      'https://api.resend.com/emails',
      expect.objectContaining({
        body: expect.objectContaining({
          subject: 'Portfolio contact from Jane Bcc: attacker@example.com',
        }),
      }),
    );
  });
});
