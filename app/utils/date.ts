/**
 * Formats an ISO date string (e.g. `2026-12-05`) into a short localized
 * month + year label (e.g. `Dec 2026` / `груд. 2026`).
 */
export function formatProjectDate(isoDate: string, locale: string): string {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;

  const bcp47 = locale === 'uk' ? 'uk-UA' : 'en-US';
  return new Intl.DateTimeFormat(bcp47, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}
