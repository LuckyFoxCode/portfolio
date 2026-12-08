<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import { contactSchema, type ContactInput } from '#shared/schemas/contact';

const { t } = useI18n();

const state = reactive<ContactInput>({
  name: '',
  email: '',
  message: '',
});

const status = ref<'idle' | 'submitting' | 'success' | 'error'>('idle');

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
  } catch {
    status.value = 'error';
  }
}
</script>

<template>
  <UForm
    :schema="contactSchema"
    :state="state"
    class="space-y-5"
    @submit="onSubmit"
  >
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
      name="message"
      required
    >
      <UTextarea
        v-model="state.message"
        :placeholder="t('contact.form.message.placeholder')"
        :rows="5"
        :disabled="status === 'submitting'"
        class="w-full"
      />
    </UFormField>

    <div aria-live="polite">
      <UAlert
        v-if="status === 'success'"
        color="success"
        variant="subtle"
        icon="i-lucide-circle-check"
        :title="t('contact.form.status.successTitle')"
        :description="t('contact.form.status.successDescription')"
      />

      <UAlert
        v-if="status === 'error'"
        role="alert"
        color="error"
        variant="subtle"
        icon="i-lucide-circle-alert"
        :title="t('contact.form.status.errorTitle')"
        :description="t('contact.form.status.errorDescription')"
      />
    </div>

    <UButton
      type="submit"
      icon="i-lucide-send"
      :loading="status === 'submitting'"
    >
      {{ status === 'submitting' ? t('contact.form.submitting') : t('contact.form.submit') }}
    </UButton>
  </UForm>
</template>
