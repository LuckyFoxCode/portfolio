<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import { createContactSchema, type ContactInput } from '#shared/schemas/contact';

const { t } = useI18n();
const localePath = useLocalePath();
const { hasEmail, copied, copyEmail, openMailApp } = useDirectEmail();

const schema = computed(() =>
  createContactSchema({
    nameMin: t('contact.form.validation.nameMin'),
    nameMax: t('contact.form.validation.nameMax'),
    emailInvalid: t('contact.form.validation.emailInvalid'),
    messageMin: t('contact.form.validation.messageMin'),
    messageMax: t('contact.form.validation.messageMax'),
  }),
);

const state = reactive<ContactInput>({
  name: '',
  email: '',
  message: '',
  website: '',
});

const status = ref<'idle' | 'submitting' | 'success' | 'rateLimited' | 'error'>('idle');
const MESSAGE_MAX_LENGTH = 2000;

watch(
  () => [state.name, state.email, state.message],
  () => {
    if (status.value === 'error' || status.value === 'rateLimited') {
      status.value = 'idle';
    }
  },
);

function getFetchStatusCode(error: unknown): number | undefined {
  if (!error || typeof error !== 'object') {
    return undefined;
  }

  const fetchError = error as { statusCode?: number; response?: { status?: number } };
  return fetchError.statusCode ?? fetchError.response?.status;
}

async function onSubmit(event: FormSubmitEvent<ContactInput>) {
  status.value = 'submitting';

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: event.data,
    });

    status.value = 'success';
    state.name = '';
    state.email = '';
    state.message = '';
    state.website = '';
  } catch (error) {
    status.value = getFetchStatusCode(error) === 429 ? 'rateLimited' : 'error';
  }
}
</script>

<template>
  <UForm
    :schema="schema"
    :state="state"
    class="space-y-5"
    @submit="onSubmit"
  >
    <div
      aria-hidden="true"
      class="sr-only"
    >
      <label for="contact-website">Website</label>
      <input
        id="contact-website"
        v-model="state.website"
        name="website"
        type="text"
        tabindex="-1"
        autocomplete="off"
      />
    </div>

    <UFormField
      :label="t('contact.form.name.label')"
      name="name"
      required
    >
      <UInput
        v-model="state.name"
        :placeholder="t('contact.form.name.placeholder')"
        autocomplete="name"
        :disabled="status === 'submitting'"
        class="w-full"
      />
    </UFormField>

    <UFormField
      :label="t('contact.form.email.label')"
      name="email"
      required
    >
      <UInput
        v-model="state.email"
        type="email"
        :placeholder="t('contact.form.email.placeholder')"
        autocomplete="email"
        :disabled="status === 'submitting'"
        class="w-full"
      />
    </UFormField>

    <UFormField
      :label="t('contact.form.message.label')"
      :hint="`${state.message.length} / ${MESSAGE_MAX_LENGTH}`"
      name="message"
      required
    >
      <UTextarea
        v-model="state.message"
        :placeholder="t('contact.form.message.placeholder')"
        :rows="5"
        :maxlength="MESSAGE_MAX_LENGTH"
        :disabled="status === 'submitting'"
        class="w-full"
      />
    </UFormField>

    <div
      aria-live="polite"
      aria-atomic="true"
    >
      <UAlert
        v-if="status === 'success'"
        role="status"
        color="success"
        variant="subtle"
        icon="i-lucide-circle-check"
        :title="t('contact.form.status.successTitle')"
        :description="t('contact.form.status.successDescription')"
      />

      <UAlert
        v-if="status === 'rateLimited'"
        role="alert"
        color="warning"
        variant="subtle"
        icon="i-lucide-clock"
        :title="t('contact.form.status.rateLimitedTitle')"
      >
        <template #description>
          <p>{{ t('contact.form.status.rateLimitedDescription') }}</p>
          <div
            v-if="hasEmail"
            class="mt-2.5 flex flex-wrap gap-2"
          >
            <UButton
              type="button"
              size="xs"
              color="warning"
              variant="soft"
              :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
              @click="copyEmail"
            >
              {{ copied ? t('contact.direct.emailCopied') : t('contact.direct.copyEmail') }}
            </UButton>
            <UButton
              type="button"
              size="xs"
              color="neutral"
              variant="outline"
              icon="i-lucide-mail"
              @click="openMailApp"
            >
              {{ t('contact.direct.openMailApp') }}
            </UButton>
          </div>
        </template>
      </UAlert>

      <UAlert
        v-if="status === 'error'"
        role="alert"
        color="error"
        variant="subtle"
        icon="i-lucide-circle-alert"
        :title="t('contact.form.status.errorTitle')"
      >
        <template #description>
          <p>{{ t('contact.form.status.errorDescription') }}</p>
          <div
            v-if="hasEmail"
            class="mt-2.5 flex flex-wrap gap-2"
          >
            <UButton
              type="button"
              size="xs"
              color="error"
              variant="soft"
              :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
              @click="copyEmail"
            >
              {{ copied ? t('contact.direct.emailCopied') : t('contact.direct.copyEmail') }}
            </UButton>
            <UButton
              type="button"
              size="xs"
              color="neutral"
              variant="outline"
              icon="i-lucide-mail"
              @click="openMailApp"
            >
              {{ t('contact.direct.openMailApp') }}
            </UButton>
          </div>
        </template>
      </UAlert>
    </div>

    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-3">
        <UButton
          type="submit"
          icon="i-lucide-send"
          :loading="status === 'submitting'"
        >
          {{ status === 'submitting' ? t('contact.form.submitting') : t('contact.form.submit') }}
        </UButton>
        <span class="text-xs text-muted">
          {{ t('contact.form.responseHint') }}
        </span>
      </div>

      <i18n-t
        keypath="contact.form.privacyNotice"
        tag="p"
        class="text-xs leading-relaxed text-muted"
      >
        <template #link>
          <NuxtLink
            :to="localePath('/privacy')"
            class="underline decoration-zinc-400/60 underline-offset-4 transition-colors hover:text-default focus-visible:rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none dark:decoration-zinc-500/60"
          >
            {{ t('contact.form.privacyLink') }}
          </NuxtLink>
        </template>
      </i18n-t>
    </div>
  </UForm>
</template>
