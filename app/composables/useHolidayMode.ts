import { isHolidaySeason } from '#shared/utils/holiday';

/**
 * Client-side seasonal flag (Dec 10 – Jan 10) so prerendered SSG pages
 * never bake the build date into static HTML.
 * Supports `?holiday=1` / `?holiday=0` query overrides for easy previewing.
 */
export function useHolidayMode() {
  const route = useRoute();
  const isHoliday = useState<boolean>('holiday-mode', () => false);

  function evaluate() {
    const override = route.query.holiday;
    if (override === '1' || override === 'true') {
      isHoliday.value = true;
      return;
    }
    if (override === '0' || override === 'false') {
      isHoliday.value = false;
      return;
    }
    isHoliday.value = isHolidaySeason();
  }

  onMounted(evaluate);

  watch(
    () => route.query.holiday,
    () => {
      if (import.meta.client) {
        evaluate();
      }
    },
  );

  return { isHoliday };
}
