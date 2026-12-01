<template>
  <div class="app-container space-y-6">
    <section class="app-card p-6">
      <h1 class="text-xl font-bold">基础组件</h1>
      <p class="mt-1 text-sm text-muted">
        组件位于 components/app，已通过 Nuxt 自动导入，可直接在任意页面使用
      </p>
    </section>

    <section class="app-card p-6">
      <h2 class="mb-4 font-semibold">AppButton</h2>
      <div class="flex flex-wrap items-center gap-3">
        <AppButton>主要按钮</AppButton>
        <AppButton variant="default">默认按钮</AppButton>
        <AppButton variant="danger">危险按钮</AppButton>
        <AppButton variant="ghost">幽灵按钮</AppButton>
        <AppButton loading>加载中</AppButton>
        <AppButton disabled>禁用</AppButton>
      </div>
      <div class="mt-4 flex flex-wrap items-center gap-3">
        <AppButton size="sm">小号</AppButton>
        <AppButton size="md">中号</AppButton>
        <AppButton size="lg">大号</AppButton>
      </div>
    </section>

    <section class="app-card p-6">
      <h2 class="mb-4 font-semibold">AppModal / AppEmpty / AppLoading</h2>
      <div class="flex flex-wrap gap-3">
        <AppButton @click="modalVisible = true">打开弹窗</AppButton>
        <AppButton variant="default" @click="showLoading = !showLoading">
          切换加载状态
        </AppButton>
      </div>
      <AppLoading v-if="showLoading" />
      <AppEmpty v-else description="这是一个空状态示例" />

      <AppModal v-model="modalVisible" title="示例弹窗">
        <p class="text-sm">弹窗内容通过默认插槽传入，底部可通过 footer 插槽自定义。</p>
        <template #footer>
          <AppButton variant="default" @click="modalVisible = false">取消</AppButton>
          <AppButton class="ml-2" @click="modalVisible = false">确定</AppButton>
        </template>
      </AppModal>
    </section>

    <section class="app-card p-6">
      <h2 class="mb-4 font-semibold">AppSwiper / AppImage</h2>
      <AppSwiper :items="slides" height="160px" />
      <div class="mt-4 flex items-center gap-3 text-sm">
        <AppImage size="44px" />
        <span class="text-muted">AppImage 在图片加载失败时自动使用兜底头像</span>
      </div>
    </section>

    <section class="app-card p-6">
      <h2 class="mb-4 font-semibold">AppChart</h2>
      <AppChart :option="chartOption" height="260px" />
    </section>
  </div>
</template>

<script setup lang="ts">
useSeo({ title: '组件示例', description: 'Nuxt3 Template 基础组件演示' })

const modalVisible = ref(false)
const showLoading = ref(false)

const slides = [
  { title: 'AppSwiper', desc: '基于 Swiper 11 的轮播组件，支持自动播放与指示器' },
  { title: '支持插槽与 Props', desc: 'items / height 可配置，样式基于 UnoCSS' },
  { title: '按需销毁', desc: '组件卸载时自动销毁 Swiper 实例' }
]

const chartOption = {
  tooltip: { trigger: 'axis' },
  grid: { left: 8, right: 16, top: 16, bottom: 8, containLabel: true },
  xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  yAxis: { type: 'value' },
  series: [
    {
      type: 'bar',
      data: [12, 20, 15, 26, 18],
      itemStyle: { color: '#16a34a', borderRadius: [4, 4, 0, 0] }
    }
  ]
}
</script>
