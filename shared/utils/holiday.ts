export const HOLIDAY_START_MONTH = 11; // December (0-indexed)
export const HOLIDAY_START_DAY = 10;
export const HOLIDAY_END_MONTH = 0; // January (0-indexed)
export const HOLIDAY_END_DAY = 10;

/**
 * Returns true during the seasonal holiday window: December 10 through January 10 (inclusive).
 */
export function isHolidaySeason(date: Date = new Date()): boolean {
  const month = date.getMonth();
  const day = date.getDate();

  if (month === HOLIDAY_START_MONTH) {
    return day >= HOLIDAY_START_DAY;
  }

  if (month === HOLIDAY_END_MONTH) {
    return day <= HOLIDAY_END_DAY;
  }

  return false;
}
