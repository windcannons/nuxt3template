<template>
  <div class="grid min-h-screen lg:grid-cols-2">
    <div
      class="hidden flex-col justify-between bg-gradient-to-br from-primary-600 to-emerald-400 p-12 text-white lg:flex"
    >
      <div class="text-2xl font-bold">{{ appName }}</div>
      <div>
        <h1 class="text-3xl font-bold leading-snug">
          开箱即用的<br />
          中后台前端模板
        </h1>
        <p class="mt-4 text-white/80">
          Nuxt3 · TypeScript · UnoCSS · Ant Design Vue · Pinia · i18n
        </p>
      </div>
      <p class="text-sm text-white/70">© {{ year }} {{ appName }}</p>
    </div>

    <div class="flex items-center justify-center bg-gray-50 p-6 dark:bg-gray-900">
      <div class="w-full max-w-sm">
        <div class="mb-8 text-center lg:hidden">
          <div class="text-xl font-bold text-primary">{{ appName }}</div>
        </div>
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
const {
  public: { appName }
} = useRuntimeConfig()
</script>
