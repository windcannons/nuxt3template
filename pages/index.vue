<template>
  <div class="app-container space-y-10 py-8">
    <!-- Hero -->
    <section
      class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 p-10 text-white shadow-lg dark:from-primary-600 dark:via-primary-700 dark:to-primary-800"
      data-aos="fade-up"
    >
      <div class="pointer-events-none absolute inset-0 opacity-10">
        <div class="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white blur-3xl" />
        <div class="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white blur-3xl" />
      </div>
      <div class="relative z-10 space-y-4">
        <span
          class="inline-block rounded-full bg-white/20 px-4 py-1 text-xs font-medium backdrop-blur"
          >v3 · 开箱即用</span
        >
        <h1 class="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{{ appName }}</h1>
        <p class="max-w-2xl text-base opacity-90 sm:text-lg">
          SSR + TypeScript + Ant Design Vue + UnoCSS + Pinia + i18n ——
          一套经过生产实践验证的中后台初始化模板
        </p>
        <div class="flex flex-wrap gap-3 pt-2">
          <NuxtLink
            to="/users"
            class="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-medium text-primary-700 shadow-md transition hover:bg-gray-100"
          >
            查看完整示例 →
          </NuxtLink>
          <NuxtLink
            to="/login"
            class="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-2.5 font-medium text-white backdrop-blur transition hover:bg-white/20"
          >
            体验登录流程
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 核心优势 -->
    <section data-aos="fade-up">
      <div class="mb-6 text-center">
        <h2 class="text-2xl font-bold sm:text-3xl">模板亮点</h2>
        <p class="mt-2 text-muted">针对中后台场景的精心选择</p>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <NuxtLink
          v-for="item in highlights"
          :key="item.title"
          :to="item.link"
          class="app-card p-5 transition-transform hover:-translate-y-1"
        >
          <div class="text-2xl">{{ item.icon }}</div>
          <h3 class="mt-3 font-semibold">{{ item.title }}</h3>
          <p class="mt-1 text-sm text-muted">{{ item.desc }}</p>
        </NuxtLink>
      </div>
    </section>

    <!-- 功能入口 -->
    <section data-aos="fade-up">
      <div class="mb-6 text-center">
        <h2 class="text-2xl font-bold sm:text-3xl">快速体验</h2>
        <p class="mt-2 text-muted">打开即用，每个页面都是一个完整示例</p>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <NuxtLink
          v-for="feature in features"
          :key="feature.to"
          :to="feature.to"
          class="app-card group p-5 transition-all hover:-translate-y-1 hover:shadow-md"
        >
          <div class="flex items-start justify-between">
            <div class="text-3xl">{{ feature.icon }}</div>
            <span class="text-primary opacity-0 transition group-hover:opacity-100">→</span>
          </div>
          <h3 class="mt-4 font-semibold">{{ feature.title }}</h3>
          <p class="mt-1 text-sm text-muted">{{ feature.desc }}</p>
        </NuxtLink>
      </div>
    </section>

    <!-- 技术栈 -->
    <section data-aos="fade-up">
      <div class="mb-6 text-center">
        <h2 class="text-2xl font-bold sm:text-3xl">技术栈</h2>
        <p class="mt-2 text-muted">每个选型都经过评估</p>
      </div>
      <div class="app-card p-5">
        <div class="flex flex-wrap justify-center gap-2.5">
          <span
            v-for="tech in techStack"
            :key="tech"
            class="rounded-md bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
          >
            {{ tech }}
          </span>
        </div>
      </div>
    </section>

    <!-- 快速上手 -->
    <section data-aos="fade-up">
      <div class="mb-6 text-center">
        <h2 class="text-2xl font-bold sm:text-3xl">快速上手</h2>
        <p class="mt-2 text-muted">三条命令开始开发</p>
      </div>
      <div class="app-card overflow-hidden p-0">
        <div
          class="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-4 py-2 dark:border-gray-700 dark:bg-gray-800"
        >
          <span class="h-3 w-3 rounded-full bg-red-400" />
          <span class="h-3 w-3 rounded-full bg-yellow-400" />
          <span class="h-3 w-3 rounded-full bg-green-400" />
          <span class="ml-2 text-xs text-muted">终端</span>
        </div>
        <div class="bg-gray-900 p-4 font-mono text-sm text-gray-100">
          <p class="mb-2"><span class="text-green-400">$</span> pnpm install</p>
          <p class="mb-2"><span class="text-green-400">$</span> pnpm dev</p>
          <p><span class="text-gray-500"># 浏览器打开 http://localhost:8090</span></p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const {
  public: { appName }
} = useRuntimeConfig()

useSeo({
  title: '首页',
  description:
    'Nuxt3 初始化模板 — SSR + TypeScript + Ant Design Vue + UnoCSS + Pinia + i18n，开箱即用'
})

const highlights = [
  {
    icon: '⚡',
    title: 'SSR / 静态生成',
    desc: '支持 nuxt dev / build / generate，自动路由与文件系统约定',
    link: '/components'
  },
  {
    icon: '🔒',
    title: '类型安全',
    desc: 'TypeScript 全覆盖，API 模块与 Store 均有完整类型定义',
    link: '/components'
  },
  {
    icon: '🎨',
    title: '按需引入',
    desc: 'Ant Design Vue 组件自动按需加载，不打包无用代码',
    link: '/components'
  },
  {
    icon: '🌙',
    title: '主题切换',
    desc: '一键浅色 / 深色切换，Ant Design Vue + UnoCSS 双主题联动',
    link: '/mine'
  },
  {
    icon: '🌍',
    title: '国际化',
    desc: 'vue-i18n 集成，cookie 记忆语言，支持懒加载 locales',
    link: '/mine'
  },
  {
    icon: '🧪',
    title: 'Mock 接口',
    desc: 'Nitro 内置登录 / 用户 CRUD 接口，脱离后端即可开发',
    link: '/login'
  }
]

const features = [
  { to: '/users', icon: '👥', title: '用户管理', desc: '完整 CRUD 示例' },
  { to: '/components', icon: '🧩', title: '组件示例', desc: '通用组件库' },
  { to: '/mine', icon: '👤', title: '个人中心', desc: '登录态 / 持久化' },
  { to: '/login', icon: '🔐', title: '登录页', desc: '表单校验示例' }
]

const techStack = [
  'Nuxt 3.11',
  'Vue 3',
  'TypeScript',
  'Vite 5',
  'Nitro',
  'Ant Design Vue 4',
  'UnoCSS',
  'Pinia',
  'vue-i18n',
  'ECharts',
  'Swiper',
  'VueUse'
]
</script>
