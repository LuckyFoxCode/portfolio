import { describe, expect, it } from 'vitest';
import {
  CV_PDF_DIR,
  CV_PDF_FILENAMES,
  getCvPdfFilename,
  getCvPdfPath,
  normalizeCvLocale,
} from '../shared/utils/cv';

describe('shared/utils/cv', () => {
  describe('normalizeCvLocale', () => {
    it('returns "uk" for Ukrainian locale variants', () => {
      expect(normalizeCvLocale('uk')).toBe('uk');
      expect(normalizeCvLocale('uk-UA')).toBe('uk');
      expect(normalizeCvLocale('  UK  ')).toBe('uk');
    });

    it('falls back to "en" for English, unknown, or empty locales', () => {
      expect(normalizeCvLocale('en')).toBe('en');
      expect(normalizeCvLocale('en-US')).toBe('en');
      expect(normalizeCvLocale('de')).toBe('en');
      expect(normalizeCvLocale('')).toBe('en');
      expect(normalizeCvLocale(null)).toBe('en');
      expect(normalizeCvLocale(undefined)).toBe('en');
    });
  });

  describe('getCvPdfFilename', () => {
    it('returns the locale-specific ATS-friendly PDF filename', () => {
      expect(getCvPdfFilename('en')).toBe(CV_PDF_FILENAMES.en);
      expect(getCvPdfFilename('uk')).toBe(CV_PDF_FILENAMES.uk);
      expect(getCvPdfFilename(undefined)).toBe(CV_PDF_FILENAMES.en);
    });
  });

  describe('getCvPdfPath', () => {
    it('returns the public download URL for the given locale', () => {
      expect(getCvPdfPath('en')).toBe(`${CV_PDF_DIR}/${CV_PDF_FILENAMES.en}`);
      expect(getCvPdfPath('uk-UA')).toBe(`${CV_PDF_DIR}/${CV_PDF_FILENAMES.uk}`);
    });
  });
});
