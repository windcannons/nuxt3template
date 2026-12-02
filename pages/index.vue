<template>
  <div class="app-container space-y-6">
    <section data-aos="fade-up">
      <AppSwiper :items="banners" height="200px" />
    </section>

    <section class="grid grid-cols-2 gap-4 lg:grid-cols-4" data-aos="fade-up">
      <div v-for="item in statCards" :key="item.label" class="app-card p-4">
        <p class="text-sm text-muted">{{ item.label }}</p>
        <p class="mt-2 text-2xl font-bold">{{ item.value }}</p>
        <p class="mt-1 text-xs" :class="item.trend >= 0 ? 'text-green-600' : 'text-red-500'">
          {{ item.trend >= 0 ? '↑' : '↓' }} {{ Math.abs(item.trend) }}%
        </p>
      </div>
    </section>

    <section class="grid gap-4 lg:grid-cols-3">
      <div class="app-card p-4 lg:col-span-2">
        <h2 class="mb-2 font-semibold">近 7 日新增用户</h2>
        <AppChart :option="trendOption" height="280px" />
      </div>
      <div class="app-card p-4">
        <h2 class="mb-2 font-semibold">角色分布</h2>
        <AppChart :option="roleOption" height="280px" />
      </div>
    </section>

    <section class="grid gap-4 md:grid-cols-3" data-aos="fade-up">
      <NuxtLink
        v-for="feature in features"
        :key="feature.to"
        :to="feature.to"
        class="app-card p-5 transition-transform duration-200 hover:-translate-y-1"
      >
        <div class="text-2xl">{{ feature.icon }}</div>
        <h3 class="mt-3 font-semibold">{{ feature.title }}</h3>
        <p class="mt-1 text-sm text-muted">{{ feature.desc }}</p>
      </NuxtLink>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { DashboardStats } from '~/api/modules/stats'
import { getDashboardStats } from '~/api/modules/stats'

useSeo({
  title: '首页',
  description: 'Nuxt3 初始化模板首页，包含数据看板、ECharts 图表、Swiper 轮播与功能入口示例'
})

const fallback: DashboardStats = {
  totalUsers: 0,
  activeUsers: 0,
  newToday: 0,
  growth: 0,
  trend: [],
  roles: []
}

const { data: stats } = await useAsyncData('dashboard-stats', () => getDashboardStats(), {
  default: () => fallback
})

const banners = [
  {
    title: 'Nuxt3 初始化模板',
    desc: 'SSR + TypeScript + UnoCSS + Ant Design Vue + Pinia + i18n 开箱即用',
    color: 'linear-gradient(135deg, #16a34a, #22c55e)'
  },
  {
    title: '基础设施已封装',
    desc: '请求层、分页列表、登录态、权限、主题、SEO 一键复用',
    color: 'linear-gradient(135deg, #0ea5e9, #6366f1)'
  },
  {
    title: 'Mock 接口可运行',
    desc: '内置 Nitro 接口：登录、用户 CRUD、统计看板，脱离后端即可开发',
    color: 'linear-gradient(135deg, #f59e0b, #ef4444)'
  }
]

const statCards = computed(() => [
  { label: '用户总数', value: stats.value?.totalUsers ?? 0, trend: stats.value?.growth ?? 0 },
  { label: '活跃用户', value: stats.value?.activeUsers ?? 0, trend: 8.2 },
  { label: '今日新增', value: stats.value?.newToday ?? 0, trend: 3.1 },
  { label: '角色数量', value: stats.value?.roles?.length ?? 0, trend: 0 }
])

const trendOption = computed(() => ({
  tooltip: { trigger: 'axis' },
  grid: { left: 8, right: 16, top: 16, bottom: 8, containLabel: true },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: (stats.value?.trend ?? []).map((item) => item.date)
  },
  yAxis: { type: 'value' },
  series: [
    {
      name: '新增用户',
      type: 'line',
      smooth: true,
      symbolSize: 6,
      data: (stats.value?.trend ?? []).map((item) => item.value),
      itemStyle: { color: '#16a34a' },
      areaStyle: { color: 'rgba(22, 163, 74, 0.15)' }
    }
  ]
}))

const roleOption = computed(() => ({
  tooltip: { trigger: 'item' },
  legend: { bottom: 0 },
  series: [
    {
      name: '角色分布',
      type: 'pie',
      radius: ['45%', '70%'],
      avoidLabelOverlap: true,
      label: { show: false },
      data: (stats.value?.roles ?? []).map((item) => ({ name: item.name, value: item.value }))
    }
  ]
}))

const features = [
  { to: '/users', icon: '👥', title: '用户管理 CRUD', desc: '查询、分页、新增、编辑、删除、详情完整示例' },
  { to: '/components', icon: '🧩', title: '基础组件库', desc: '按钮、弹窗、表格、分页、图表、轮播等通用组件' },
  { to: '/mine', icon: '⚙️', title: '个人中心', desc: '登录态、主题切换、国际化与 Pinia 持久化演示' }
]
</script>
