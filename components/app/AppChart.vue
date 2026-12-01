<template>
  <div class="w-full" :style="{ height }">
    <client-only>
      <v-chart class="h-full w-full" :option="option" autoresize />
    </client-only>
  </div>
</template>

<script setup lang="ts">
import VChart from 'vue-echarts'

withDefaults(
  defineProps<{
    option: any
    height?: string
  }>(),
  {
    height: '320px'
  }
)
</script>
