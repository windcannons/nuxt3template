<template>
  <div class="overflow-hidden rounded-xl bg-slate-900">
    <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-800 px-3.5 py-2">
      <div class="flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span class="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        <span class="h-2.5 w-2.5 rounded-full bg-green-400" />
        <span class="ml-1.5 font-mono text-xs text-gray-100">{{ title }}</span>
      </div>
      <div class="flex items-center gap-2.5">
        <span class="text-xs text-gray-400">{{ lang }} · {{ lineCount }} 行</span>
        <button type="button" class="code-btn" @click="expanded = !expanded">
          {{ expanded ? '收起' : '展开' }}
        </button>
        <button type="button" class="code-btn" @click="copy">
          {{ copied ? '已复制' : '复制' }}
        </button>
      </div>
    </div>
    <ClientOnly>
      <pre class="code-body" :class="{ 'is-collapsed': !expanded }"><code>{{ code }}</code></pre>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title: string
    code: string
    lang?: string
  }>(),
  {
    lang: 'ts'
  }
)

const lineCount = computed(() => props.code.split('\n').length)
// 短代码默认展开，长代码默认收起
const expanded = ref(lineCount.value <= 40)
const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1500)
  } catch {
    // 剪贴板不可用时静默失败
  }
}
</script>

<style scoped>
.code-btn {
  padding: 1px 8px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 6px;
  color: #cbd5e1;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.code-btn:hover {
  border-color: #22c55e;
  color: #4ade80;
}

.code-body {
  max-height: 460px;
  margin: 0;
  padding: 16px;
  overflow: auto;
  color: #e2e8f0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.7;
  white-space: pre;
  tab-size: 4;
}

.code-body.is-collapsed {
  max-height: 168px;
}
</style>
