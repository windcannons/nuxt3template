<template>
  <button
    type="button"
    class="icon-btn"
    :title="isDark ? '切换到浅色' : '切换到深色'"
    @click="toggle"
  >
    <el-icon>
      <Sunny v-if="isDark" />
      <Moon v-else />
    </el-icon>
  </button>
</template>

<script setup lang="ts">
import { Moon, Sunny } from '@element-plus/icons-vue'

const { isDark, toggle } = useTheme()
</script>
