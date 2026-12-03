<template>
  <div class="app-container space-y-4">
    <div class="app-card p-6">
      <div class="flex flex-col items-center gap-4 sm:flex-row">
        <AppImage :src="user?.avatar" size="72px" />
        <div class="text-center sm:text-left">
          <p class="text-xl font-bold">{{ user?.nickname || '游客' }}</p>
          <p class="text-sm text-muted">
            {{ isLoggedIn ? `@${user?.username}` : '登录后可查看个人信息' }}
          </p>
        </div>
        <div class="flex gap-2 sm:ml-auto">
          <AppButton v-if="!isLoggedIn" @click="navigateTo('/login')">去登录</AppButton>
          <AppButton v-else variant="default" @click="logout()">退出登录</AppButton>
        </div>
      </div>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div class="app-card p-5">
        <h2 class="font-semibold">偏好设置</h2>
        <div class="mt-4 space-y-3 text-sm">
          <div class="flex-between">
            <span>主题模式</span>
            <AppThemeToggle />
          </div>
          <div class="flex-between">
            <span>界面语言</span>
            <AppLangSwitch />
          </div>
          <div class="flex-between">
            <span>当前主题</span>
            <span class="text-muted">{{ isDark ? '深色' : '浅色' }}</span>
          </div>
        </div>
      </div>

      <div class="app-card p-5">
        <h2 class="font-semibold">最近搜索（Pinia 持久化）</h2>
        <div class="mt-4 flex flex-wrap gap-2">
          <span v-if="!recentKeywords.length" class="text-sm text-muted">
            暂无记录，去用户管理页搜索试试
          </span>
          <span
            v-for="item in recentKeywords"
            :key="item"
            class="rounded-full bg-gray-100 px-3 py-1 text-xs dark:bg-gray-700"
          >
            {{ item }}
          </span>
        </div>
        <AppButton
          v-if="recentKeywords.length"
          size="sm"
          variant="ghost"
          class="mt-3"
          @click="clearKeywords()"
        >
          清空记录
        </AppButton>
      </div>
    </div>

    <div class="app-card p-5">
      <h2 class="font-semibold">工具函数示例</h2>
      <div class="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        <p>formatDateTime：{{ formatDateTime(new Date()) }}</p>
        <p>formatMoney：{{ formatMoney(12345.678) }}</p>
        <p>formatNumber：{{ formatNumber(1234567) }}</p>
        <p>maskPhone：{{ maskPhone('13812345678') }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeo({ title: '个人中心', description: '登录态、主题、国际化与持久化演示', noindex: true })

const { user, isLoggedIn, logout } = useAuth()
const { isDark } = useTheme()
const { recentKeywords, clearKeywords } = useAppStore()
</script>
