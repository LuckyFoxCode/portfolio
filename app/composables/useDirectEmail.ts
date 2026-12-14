/**
 * Assembles the direct-contact email on demand on the client from split
 * `runtimeConfig.public` parts so the literal `user@domain` string never
 * appears in prerendered HTML or the git repository.
 */
export function useDirectEmail() {
  const config = useRuntimeConfig();
  const copied = ref(false);
  let resetTimer: ReturnType<typeof setTimeout> | null = null;

  const user = computed(() => String(config.public.contactEmailUser ?? '').trim());
  const domain = computed(() => String(config.public.contactEmailDomain ?? '').trim());
  const hasEmail = computed(() => Boolean(user.value && domain.value));

  function getEmail(): string {
    if (!hasEmail.value) return '';
    return `${user.value}@${domain.value}`;
  }

  async function copyEmail(): Promise<boolean> {
    const email = getEmail();
    if (!email || !import.meta.client) return false;

    try {
      await navigator.clipboard.writeText(email);
      copied.value = true;

      if (resetTimer) {
        clearTimeout(resetTimer);
      }

      resetTimer = setTimeout(() => {
        copied.value = false;
        resetTimer = null;
      }, 2500);

      return true;
    } catch {
      return false;
    }
  }

  function openMailApp() {
    const email = getEmail();
    if (!email || !import.meta.client) return;
    window.location.href = `mailto:${email}`;
  }

  onUnmounted(() => {
    if (resetTimer) {
      clearTimeout(resetTimer);
      resetTimer = null;
    }
  });

  return {
    hasEmail,
    copied,
    getEmail,
    copyEmail,
    openMailApp,
  };
}
