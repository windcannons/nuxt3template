<template>
  <button
    type="button"
    class="icon-btn"
    :title="isDark ? '切换到浅色' : '切换到深色'"
    @click="toggle"
  >
    <BulbFilled v-if="isDark" />
    <BulbOutlined v-else />
  </button>
</template>

<script setup lang="ts">
import BulbOutlined from '@ant-design/icons-vue/es/icons/BulbOutlined'
import BulbFilled from '@ant-design/icons-vue/es/icons/BulbFilled'

const { isDark, toggle } = useTheme()
</script>
