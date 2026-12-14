export type CvLocale = 'en' | 'uk';

export const CV_PDF_DIR = '/downloads';

export const CV_PDF_FILENAMES: Readonly<Record<CvLocale, string>> = {
  en: 'Serhii-Shabala-Junior-Frontend-CV-EN.pdf',
  uk: 'Serhii-Shabala-Junior-Frontend-CV-UK.pdf',
};

/**
 * Resolves any i18n locale string (e.g. "uk", "uk-UA", "en", undefined)
 * to one of the supported CV document locales.
 */
export function normalizeCvLocale(locale: string | null | undefined): CvLocale {
  return locale?.trim().toLowerCase().startsWith('uk') ? 'uk' : 'en';
}

export function getCvPdfFilename(locale: string | null | undefined): string {
  return CV_PDF_FILENAMES[normalizeCvLocale(locale)];
}

export function getCvPdfPath(locale: string | null | undefined): string {
  return `${CV_PDF_DIR}/${getCvPdfFilename(locale)}`;
}
