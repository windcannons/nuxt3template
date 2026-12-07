<template>
  <header
    class="sticky top-0 z-30 border-b border-solid border-gray-200 bg-white/90 backdrop-blur dark:border-gray-700 dark:bg-gray-900/90"
  >
    <div class="app-container flex h-16 items-center justify-between">
      <div class="flex items-center gap-6">
        <NuxtLink to="/" class="flex items-center gap-2 text-lg font-bold">
          <span class="flex-center h-8 w-8 rounded-lg bg-primary text-white">N</span>
          <span class="hidden sm:inline">{{ appName }}</span>
        </NuxtLink>
        <nav class="flex items-center gap-1 text-sm">
          <NuxtLink
            v-for="item in navs"
            :key="item.to"
            :to="item.to"
            class="rounded-lg px-3 py-2 text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            active-class="text-primary font-semibold"
          >
            {{ t(item.label) }}
          </NuxtLink>
        </nav>
      </div>

      <div class="flex items-center gap-2">
        <AppLangSwitch />
        <AppThemeToggle />
        <NuxtLink
          v-if="isLoggedIn"
          to="/mine"
          class="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <AppImage :src="user?.avatar" size="28px" />
          <span class="hidden text-sm sm:inline">{{ user?.nickname }}</span>
        </NuxtLink>
        <AppButton v-else size="sm" @click="navigateTo('/login')">
          {{ t('nav.login') }}
        </AppButton>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const { t } = useI18n()
const { isLoggedIn, user } = useAuth()
const {
  public: { appName }
} = useRuntimeConfig()

const navs = [
  { to: '/', label: 'nav.home' },
  { to: '/users', label: 'nav.users' },
  { to: '/components', label: 'nav.components' },
  { to: '/source', label: 'nav.source' }
]
</script>
