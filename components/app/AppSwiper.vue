<template>
  <div ref="root" class="swiper w-full" :style="{ height }">
    <div class="swiper-wrapper">
      <div v-for="(item, index) in items" :key="index" class="swiper-slide">
        <div
          class="flex h-full w-full flex-col justify-center overflow-hidden rounded-xl px-6 text-white sm:px-10"
          :style="{ background: item.color || 'linear-gradient(135deg, #16a34a, #22c55e)' }"
        >
          <h3 class="text-xl font-semibold sm:text-2xl">{{ item.title }}</h3>
          <p v-if="item.desc" class="mt-2 text-sm opacity-90">{{ item.desc }}</p>
        </div>
      </div>
    </div>
    <div class="swiper-pagination" />
  </div>
</template>

<script setup lang="ts">
import Swiper from 'swiper'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const props = withDefaults(
  defineProps<{
    items: { title: string; desc?: string; color?: string }[]
    height?: string
  }>(),
  {
    height: '180px'
  }
)

const root = ref<HTMLElement | null>(null)
let instance: Swiper | null = null

onMounted(() => {
  if (!root.value) return
  instance = new Swiper(root.value, {
    modules: [Autoplay, Pagination],
    loop: props.items.length > 1,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false
    },
    pagination: {
      el: root.value.querySelector('.swiper-pagination') as HTMLElement,
      clickable: true
    }
  })
})

onBeforeUnmount(() => {
  instance?.destroy(true, true)
  instance = null
})
</script>
