import { contactSchema } from '#shared/schemas/contact';

function isHoneypotTriggered(body: unknown): boolean {
  if (!body || typeof body !== 'object') {
    return false;
  }

  const website = (body as Record<string, unknown>).website;
  return typeof website === 'string' && website.trim().length > 0;
}

export default defineEventHandler(async (event) => {
  const rawBody = await readBody(event);

  if (isHoneypotTriggered(rawBody)) {
    return { ok: true };
  }

  const clientIp = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown';
  const rateLimit = contactRateLimiter.check(clientIp);

  if (!rateLimit.allowed) {
    setResponseHeader(event, 'Retry-After', rateLimit.retryAfterSeconds);
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many requests. Please try again later.',
    });
  }

  const parsed = contactSchema.safeParse(rawBody);

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid contact form payload',
    });
  }

  const { resendApiKey, contactEmailFrom, contactEmailTo } = useRuntimeConfig(event);

  if (!resendApiKey || !contactEmailTo) {
    console.error('[contact] Missing required runtimeConfig: resendApiKey or contactEmailTo');
    throw createError({
      statusCode: 500,
      statusMessage: 'Email service is not configured',
    });
  }

  const { name, email, message } = parsed.data;
  const safeName = name.replace(/[\r\n]+/g, ' ');

  try {
    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: {
        from: contactEmailFrom,
        to: [contactEmailTo],
        reply_to: email,
        subject: `Portfolio contact from ${safeName}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      },
    });
  } catch (error) {
    console.error('[contact] Failed to send email via Resend', error);
    throw createError({
      statusCode: 502,
      statusMessage: 'Failed to send message',
    });
  }

  return { ok: true };
});
