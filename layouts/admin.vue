<template>
  <div class="flex min-h-screen bg-gray-50 dark:bg-gray-900">
    <aside
      class="hidden w-56 shrink-0 border-r border-solid border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 md:block"
    >
      <NuxtLink to="/" class="mb-6 flex items-center gap-2 text-lg font-bold">
        <span class="flex-center h-8 w-8 rounded-lg bg-primary text-white">N</span>
        Nuxt3 Admin
      </NuxtLink>
      <nav class="space-y-1">
        <NuxtLink
          v-for="item in menus"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
          exact-active-class="bg-primary-50 text-primary font-semibold dark:bg-gray-700"
        >
          <component :is="item.icon" />
          <span>{{ item.label }}</span>
        </NuxtLink>
      </nav>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <header
        class="flex h-16 items-center justify-between border-b border-solid border-gray-200 bg-white px-4 dark:border-gray-700 dark:bg-gray-800 sm:px-6"
      >
        <div class="flex items-center gap-3">
          <NuxtLink to="/" class="text-sm text-muted hover:text-primary">返回前台</NuxtLink>
          <span class="text-gray-300">/</span>
          <span class="text-sm font-semibold">{{ route.meta.title || '后台管理' }}</span>
        </div>
        <div class="flex items-center gap-2">
          <AppLangSwitch />
          <AppThemeToggle />
          <a-dropdown>
            <span class="flex cursor-pointer items-center gap-2">
              <AppImage :src="user?.avatar" size="28px" />
              <span class="text-sm">{{ user?.nickname || '未登录' }}</span>
            </span>
            <template #overlay>
              <a-menu>
                <a-menu-item key="mine" @click="navigateTo('/mine')">个人中心</a-menu-item>
                <a-menu-divider />
                <a-menu-item key="logout" @click="handleLogout">退出登录</a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
        </div>
      </header>

      <main class="flex-1 p-4 sm:p-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import FileTextOutlined from '@ant-design/icons-vue/es/icons/FileTextOutlined'
import AppstoreOutlined from '@ant-design/icons-vue/es/icons/AppstoreOutlined'
import UserOutlined from '@ant-design/icons-vue/es/icons/UserOutlined'

const { user, logout } = useAuth()
const route = useRoute()

const menus = [
  { to: '/users', label: '用户管理', icon: UserOutlined },
  { to: '/components', label: '组件示例', icon: AppstoreOutlined },
  { to: '/', label: '前台首页', icon: FileTextOutlined }
]

async function handleLogout() {
  await logout()
}
</script>
