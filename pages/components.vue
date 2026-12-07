<template>
  <div class="app-container space-y-6 py-6">
    <section class="app-card p-6">
      <h1 class="text-xl font-bold">基础组件</h1>
      <p class="mt-1 text-sm text-muted">
        组件位于 components/app，已通过 Nuxt 自动导入，可直接在任意页面使用
      </p>
    </section>

    <!-- 按钮 -->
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
      <AppCode class="mt-4" title="components/app/AppButton.vue（节选）" :code="buttonUsage" />
    </section>

    <!-- 弹窗 / 空状态 / 加载 -->
    <section class="app-card p-6">
      <h2 class="mb-4 font-semibold">AppModal / AppEmpty / AppLoading</h2>
      <div class="flex flex-wrap gap-3">
        <AppButton @click="modalVisible = true">打开弹窗</AppButton>
        <AppButton variant="default" @click="showLoading = !showLoading"> 切换加载状态 </AppButton>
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

    <!-- 轮播 / 图片 -->
    <section class="app-card p-6">
      <h2 class="mb-4 font-semibold">AppSwiper / AppImage</h2>
      <AppSwiper :items="slides" height="160px" />
      <div class="mt-4 flex items-center gap-3 text-sm">
        <AppImage size="44px" />
        <span class="text-muted">AppImage 在图片加载失败时自动使用兜底头像</span>
      </div>
    </section>

    <!-- 图表 -->
    <section class="app-card p-6">
      <h2 class="mb-4 font-semibold">AppChart</h2>
      <AppChart :option="chartOption" height="260px" />
    </section>

    <!-- 表格 / 分页 / 搜索栏 -->
    <section class="app-card p-6">
      <h2 class="mb-4 font-semibold">AppTable / AppPagination / AppSearchBar</h2>
      <ClientOnly>
        <AppSearchBar @search="page = 1" @reset="handleReset">
          <a-input v-model:value="keyword" class="!w-56" placeholder="按姓名筛选" allow-clear />
        </AppSearchBar>
      </ClientOnly>

      <AppTable :data="pagedRows" :columns="tableColumns" selectable>
        <template #role="{ row }">
          <a-tag :color="row.role === '管理员' ? 'green' : 'default'">{{ row.role }}</a-tag>
        </template>
      </AppTable>

      <AppPagination
        v-model:page="page"
        v-model:page-size="pageSize"
        :total="filteredRows.length"
        :page-sizes="[5, 10, 20]"
      />
    </section>

    <!-- 语言 / 主题 -->
    <section class="app-card p-6">
      <h2 class="mb-4 font-semibold">AppLangSwitch / AppThemeToggle</h2>
      <div class="flex flex-wrap items-center gap-4 text-sm">
        <div class="flex items-center gap-2">
          <span class="text-muted">语言：</span>
          <AppLangSwitch />
        </div>
        <div class="flex items-center gap-2">
          <span class="text-muted">主题：</span>
          <AppThemeToggle />
        </div>
      </div>
    </section>

    <!-- 请求封装 -->
    <section class="space-y-4">
      <div>
        <h2 class="text-xl font-bold">请求封装</h2>
        <p class="mt-1 text-sm text-muted">
          api/request.ts —— $fetch 二次封装，统一解包、鉴权、去重与错误提示
        </p>
      </div>
      <AppCode title="api/request.ts" :code="requestCode" />
    </section>

    <!-- 组合式函数 -->
    <section class="space-y-4">
      <div>
        <h2 class="text-xl font-bold">组合式函数</h2>
        <p class="mt-1 text-sm text-muted">
          composables 目录下的通用逻辑，已自动导入；每张卡片可直接操作体验效果
        </p>
      </div>

      <div class="grid gap-4 lg:grid-cols-2">
        <!-- useRequest -->
        <div class="app-card flex flex-col p-5">
          <div class="flex-between">
            <h3 class="font-semibold">useRequest</h3>
            <span
              class="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700"
            >
              请求状态
            </span>
          </div>
          <p class="mt-1 text-sm text-muted">统一 loading / error / data，支持 run 与 refresh</p>
          <div class="demo-box mt-3">
            <AppButton size="sm" :loading="requestLoading" @click="runRequest()"
              >发起模拟请求</AppButton
            >
            <div v-if="requestLoading" class="mt-3">
              <AppLoading text="请求中..." />
            </div>
            <p v-else-if="requestError" class="mt-3 text-sm text-red-500">
              {{ requestError.message }}
            </p>
            <div v-else-if="requestData" class="mt-3 text-sm">
              <p>返回时间：{{ requestData.time }}</p>
              <p class="mt-1 text-muted">随机总数：{{ requestData.total }}</p>
            </div>
            <p v-else class="mt-3 text-sm text-muted">点击按钮发起一次 800ms 的模拟请求</p>
          </div>
          <AppCode class="mt-3" title="使用方式" :code="useRequestUsage" />
        </div>

        <!-- usePaginatedList -->
        <div class="app-card flex flex-col p-5">
          <div class="flex-between">
            <h3 class="font-semibold">usePaginatedList</h3>
            <span
              class="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700"
            >
              分页列表
            </span>
          </div>
          <p class="mt-1 text-sm text-muted">分页、加载更多、刷新与每页条数切换</p>
          <div class="demo-box mt-3">
            <div class="flex-between text-xs text-muted">
              <span>共 {{ pageTotal }} 条</span>
              <span>第 {{ pageCurrent }} 页 · {{ pagePageSize }} 条/页</span>
            </div>
            <ul class="mt-2 space-y-1 text-sm">
              <li
                v-for="row in pageList"
                :key="row.email"
                class="flex items-center justify-between rounded-md bg-gray-50 px-2 py-1 dark:bg-gray-700"
              >
                <span>{{ row.name }}</span>
                <span class="text-muted">{{ row.role }}</span>
              </li>
            </ul>
            <div class="mt-3 flex gap-2">
              <AppButton size="sm" :disabled="pageLoading || !hasMore" @click="loadMore">
                加载更多
              </AppButton>
              <AppButton size="sm" variant="default" :disabled="pageLoading" @click="refreshPage">
                刷新
              </AppButton>
            </div>
          </div>
          <AppCode class="mt-3" title="使用方式" :code="usePaginatedListUsage" />
        </div>

        <!-- useTable -->
        <div class="app-card flex flex-col p-5">
          <div class="flex-between">
            <h3 class="font-semibold">useTable</h3>
            <span
              class="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700"
            >
              表格页
            </span>
          </div>
          <p class="mt-1 text-sm text-muted">在分页列表基础上增加多选与弹窗表单状态</p>
          <div class="demo-box mt-3">
            <div class="flex-between text-sm">
              <span class="text-muted">已选 {{ tableSelection.length }} 项</span>
              <AppButton size="sm" @click="openCreate">新增</AppButton>
            </div>
            <AppTable
              class="mt-2"
              :data="tableList"
              :columns="tableColumnsDemo"
              selectable
              @selection-change="onSelectionChange"
            />
            <AppPagination
              class="mt-2"
              :total="tableTotal"
              :page="tablePage"
              :page-size="tablePageSize"
              @update:page="onPageChange"
              @update:page-size="onSizeChange"
            />
          </div>
          <AppModal v-model="dialogVisible" :title="tableEditing ? '编辑用户' : '新增用户'">
            <p class="text-sm">当前操作：{{ tableEditing ? tableEditing.name : '新增用户' }}</p>
            <template #footer>
              <AppButton variant="default" @click="closeDialog">取消</AppButton>
              <AppButton class="ml-2" @click="closeDialog">确定</AppButton>
            </template>
          </AppModal>
          <AppCode class="mt-3" title="使用方式" :code="useTableUsage" />
        </div>

        <!-- useAuth / usePermission -->
        <div class="app-card flex flex-col p-5">
          <div class="flex-between">
            <h3 class="font-semibold">useAuth / usePermission</h3>
            <span
              class="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700"
            >
              登录态与权限
            </span>
          </div>
          <p class="mt-1 text-sm text-muted">token、用户资料、角色判断与权限校验</p>
          <div class="demo-box mt-3 space-y-2 text-sm">
            <div class="flex-between">
              <span class="text-muted">登录状态</span>
              <span :class="isLoggedIn ? 'text-green-600' : 'text-gray-400'">
                {{ isLoggedIn ? '已登录' : '未登录' }}
              </span>
            </div>
            <div class="flex-between">
              <span class="text-muted">用户</span>
              <span>{{ user?.nickname || '-' }}</span>
            </div>
            <div class="flex-between">
              <span class="text-muted">角色</span>
              <span>{{ roles.length ? roles.join(' / ') : '-' }}</span>
            </div>
            <div class="flex flex-wrap gap-2 pt-1">
              <span class="check-chip" :class="{ 'is-ok': hasPermission('admin') }">
                hasPermission('admin')
              </span>
              <span class="check-chip" :class="{ 'is-ok': hasRole('editor') }">
                hasRole('editor')
              </span>
            </div>
            <NuxtLink v-if="!isLoggedIn" to="/login" class="inline-block text-xs text-primary">
              去登录体验 →
            </NuxtLink>
          </div>
          <AppCode class="mt-3" title="使用方式" :code="useAuthUsage" />
        </div>

        <!-- useTheme -->
        <div class="app-card flex flex-col p-5">
          <div class="flex-between">
            <h3 class="font-semibold">useTheme</h3>
            <span
              class="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700"
            >
              主题
            </span>
          </div>
          <p class="mt-1 text-sm text-muted">深浅色切换，cookie 持久化，与 Ant Design Vue 联动</p>
          <div class="demo-box mt-3 flex items-center justify-between text-sm">
            <div>
              <p class="text-muted">当前模式</p>
              <p class="mt-1 font-medium">
                {{ themeMode === 'dark' ? '深色 dark' : '浅色 light' }}
              </p>
            </div>
            <AppButton size="sm" @click="toggleTheme">切换主题</AppButton>
          </div>
          <AppCode class="mt-3" title="使用方式" :code="useThemeUsage" />
        </div>

        <!-- useSeo -->
        <div class="app-card flex flex-col p-5">
          <div class="flex-between">
            <h3 class="font-semibold">useSeo</h3>
            <span
              class="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700"
            >
              SEO
            </span>
          </div>
          <p class="mt-1 text-sm text-muted">
            统一 title / description / Open Graph / canonical，写入页面 head
          </p>
          <div class="demo-box mt-3 text-sm text-muted">
            该组合式函数只修改 head，无页面元素；可在浏览器开发者工具中查看本页的 title 与 meta
            标签。
          </div>
          <AppCode class="mt-3" title="使用方式" :code="useSeoUsage" />
        </div>
      </div>
    </section>

    <!-- 工具函数 -->
    <section class="space-y-4">
      <div>
        <h2 class="text-xl font-bold">工具函数</h2>
        <p class="mt-1 text-sm text-muted">utils 目录：格式化、校验、存储与环境判断，SSR 安全</p>
      </div>
      <div class="grid gap-4 lg:grid-cols-2">
        <div v-for="item in utilsList" :key="item.file" class="app-card p-5">
          <div class="flex-between">
            <h3 class="font-semibold">{{ item.title }}</h3>
            <span
              class="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700"
            >
              {{ item.tag }}
            </span>
          </div>
          <p class="mt-1 mb-3 text-sm text-muted">{{ item.desc }}</p>
          <AppCode :title="item.file" :code="item.code" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// 直接读取源码文件，保证展示内容与工程实现一致
import requestCode from '~/api/request.ts?raw'
import formatCode from '~/utils/format.ts?raw'
import validateCode from '~/utils/validate.ts?raw'
import storageCode from '~/utils/storage.ts?raw'
import envCode from '~/utils/env.ts?raw'

useSeo({ title: '组件与源码', description: 'Nuxt3 Template 组件、组合式函数与工具函数演示' })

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

const buttonUsage = `<AppButton>主要按钮</AppButton>
<AppButton variant="default">默认按钮</AppButton>
<AppButton variant="danger">危险按钮</AppButton>

<AppButton size="sm">小号</AppButton>
<AppButton size="lg">大号</AppButton>
<AppButton loading>加载中</AppButton>`

// 表格演示数据
const tableColumns = [
  { prop: 'name', label: '姓名' },
  { prop: 'email', label: '邮箱' },
  { prop: 'role', label: '角色', slot: 'role' }
]

const allRows = [
  { name: '张三', email: 'zhangsan@example.com', role: '管理员' },
  { name: '李四', email: 'lisi@example.com', role: '编辑' },
  { name: '王五', email: 'wangwu@example.com', role: '访客' },
  { name: '赵六', email: 'zhaoliu@example.com', role: '编辑' },
  { name: '钱七', email: 'qianqi@example.com', role: '访客' },
  { name: '孙八', email: 'sunba@example.com', role: '编辑' },
  { name: '周九', email: 'zhoujiu@example.com', role: '访客' },
  { name: '吴十', email: 'wushi@example.com', role: '管理员' }
]

const keyword = ref('')
const page = ref(1)
const pageSize = ref(5)

const filteredRows = computed(() =>
  allRows.filter((row) => row.name.includes(keyword.value.trim()))
)
const pagedRows = computed(() =>
  filteredRows.value.slice((page.value - 1) * pageSize.value, page.value * pageSize.value)
)

watch(keyword, () => {
  page.value = 1
})

function handleReset() {
  keyword.value = ''
  page.value = 1
}

// ---------- 组合式函数可视化演示 ----------
type DemoRow = (typeof allRows)[number]

// useRequest：模拟一次异步请求
const {
  data: requestData,
  loading: requestLoading,
  error: requestError,
  run: runRequest
} = useRequest(async () => {
  await new Promise((resolve) => setTimeout(resolve, 800))
  return {
    time: new Date().toLocaleTimeString('zh-CN'),
    total: Math.floor(Math.random() * 100)
  }
})

// usePaginatedList：分页 + 加载更多
const {
  list: pageList,
  total: pageTotal,
  page: pageCurrent,
  pageSize: pagePageSize,
  loading: pageLoading,
  hasMore,
  loadMore,
  refresh: refreshPage
} = usePaginatedList<DemoRow, { page: number; pageSize: number }>(
  async ({ page, pageSize }) => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const start = (page - 1) * pageSize
    return { list: allRows.slice(start, start + pageSize), total: allRows.length }
  },
  { pageSize: 4, immediate: true }
)

// useTable：分页列表 + 多选 + 弹窗
const {
  list: tableList,
  total: tableTotal,
  page: tablePage,
  pageSize: tablePageSize,
  selection: tableSelection,
  onSelectionChange,
  onPageChange,
  onSizeChange,
  dialogVisible,
  editing: tableEditing,
  openCreate,
  closeDialog
} = useTable<DemoRow, { page: number; pageSize: number }>(
  async ({ page, pageSize }) => {
    const start = (page - 1) * pageSize
    return { list: allRows.slice(start, start + pageSize), total: allRows.length }
  },
  { pageSize: 4, immediate: true }
)

const tableColumnsDemo = [
  { prop: 'name', label: '姓名' },
  { prop: 'role', label: '角色' }
]

// useAuth / usePermission
const { isLoggedIn, user, roles, hasRole } = useAuth()
const { hasPermission } = usePermission()

// useTheme
const { mode: themeMode, toggle: toggleTheme } = useTheme()

// ---------- 使用方式示例 ----------
const useRequestUsage = `const { data, loading, error, run, refresh } = useRequest(
  () => http.get('/api/stats'),
  { initialData: null }
)

await run()      // 手动触发
await refresh()  // 使用上次参数重试`

const usePaginatedListUsage = `const { list, total, hasMore, loadMore, onPageChange } =
  usePaginatedList(fetcher, { pageSize: 10, immediate: true })

list.value      // 当前数据
hasMore.value   // 是否还有下一页
loadMore()
onPageChange(2)`

const useTableUsage = `const {
  list, page, total, selection,
  dialogVisible, editing,
  openCreate, openEdit, closeDialog
} = useTable(fetcher, { immediate: true })

selection.value   // 已选行
openCreate()      // 打开新增弹窗
openEdit(row)     // 打开编辑弹窗`

const useAuthUsage = `const { isLoggedIn, user, roles, hasRole, login, logout } = useAuth()
const { hasPermission } = usePermission()

if (hasRole('admin')) { /* ... */ }
hasPermission(['admin', 'editor'])`

const useThemeUsage = `const { mode, isDark, setMode, toggle, initTheme } = useTheme()

toggle()          // 浅色 / 深色切换
setMode('dark')   // 指定模式`

const useSeoUsage = `useSeo({
  title: '页面标题',
  description: '页面描述',
  noindex: true // 私有页面禁止收录
})`

const utilsList = [
  {
    title: '格式化',
    tag: 'format',
    file: 'utils/format.ts',
    desc: '时间、金额、数字格式化，文本截断与手机号脱敏',
    code: formatCode
  },
  {
    title: '校验',
    tag: 'validate',
    file: 'utils/validate.ts',
    desc: '邮箱、手机号与必填校验',
    code: validateCode
  },
  {
    title: '本地存储',
    tag: 'storage',
    file: 'utils/storage.ts',
    desc: 'SSR 安全的 localStorage 封装，自动 JSON 序列化',
    code: storageCode
  },
  {
    title: '环境判断',
    tag: 'env',
    file: 'utils/env.ts',
    desc: '基于 import.meta 的 isDev / isProd 判断',
    code: envCode
  }
]
</script>

<style scoped>
.demo-box {
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
}

:global(.dark) .demo-box {
  border-color: #374151;
  background: #111827;
}

.check-chip {
  padding: 2px 8px;
  border-radius: 6px;
  background: #f3f4f6;
  color: #6b7280;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
}

.check-chip.is-ok {
  background: #f0fdf4;
  color: #15803d;
}

:global(.dark) .check-chip {
  background: #1f2937;
  color: #9ca3af;
}

:global(.dark) .check-chip.is-ok {
  background: rgba(34, 197, 94, 0.15);
  color: #4ade80;
}
</style>
