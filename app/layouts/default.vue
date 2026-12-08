<template>
  <div class="relative flex min-h-screen flex-col overflow-x-clip bg-default text-default">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-144 bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(16,185,129,0.14),transparent)] dark:bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(16,185,129,0.22),transparent)]"
    />
    <AppHeader />
    <main class="page-transition-content flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
