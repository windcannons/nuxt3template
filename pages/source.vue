<template>
  <div class="app-container space-y-8 py-8">
    <section class="text-center">
      <span class="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
        JS 封装
      </span>
      <h1 class="mt-3 text-2xl font-bold sm:text-3xl">封装方法一览</h1>
      <p class="mt-2 text-sm text-muted">
        共 {{ totalModules }} 个模块 · {{ totalExports }} 个导出方法，源码由 Vite
        <code class="inline-code">?raw</code> 直接读取，与工程实现保持一致
      </p>
    </section>

    <section v-for="group in groups" :key="group.title" class="space-y-4">
      <div>
        <h2 class="text-xl font-bold">{{ group.title }}</h2>
        <p class="mt-1 text-sm text-muted">{{ group.desc }}</p>
      </div>

      <div class="grid gap-4 lg:grid-cols-2">
        <div
          v-for="item in group.modules"
          :key="item.file"
          class="app-card flex min-w-0 flex-col p-5"
        >
          <div class="flex-between">
            <h3 class="font-semibold">{{ item.title }}</h3>
            <span
              class="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700"
            >
              {{ item.tag }}
            </span>
          </div>
          <p class="mt-1 font-mono text-xs text-gray-400">{{ item.file }}</p>
          <p class="mt-1.5 text-sm text-muted">{{ item.desc }}</p>

          <ul class="mt-3 flex flex-wrap gap-1.5">
            <li
              v-for="api in item.exports"
              :key="api"
              class="rounded-md bg-primary-50 px-2 py-0.5 font-mono text-[11px] leading-5 text-primary-700"
            >
              {{ api }}
            </li>
          </ul>

          <AppCode
            class="mt-4"
            :title="item.codeTitle || item.file"
            :lang="item.file.endsWith('.js') ? 'js' : 'ts'"
            :code="item.code"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// 直接读取源码，避免展示内容与实现脱节
import requestCode from '~/api/request.ts?raw'
import authApiCode from '~/api/modules/auth.ts?raw'
import userApiCode from '~/api/modules/user.ts?raw'
import statsApiCode from '~/api/modules/stats.ts?raw'
import useRequestCode from '~/composables/useRequest.ts?raw'
import usePaginatedListCode from '~/composables/usePaginatedList.ts?raw'
import useTableCode from '~/composables/useTable.ts?raw'
import useAuthCode from '~/composables/useAuth.ts?raw'
import usePermissionCode from '~/composables/usePermission.ts?raw'
import useSeoCode from '~/composables/useSeo.ts?raw'
import useThemeCode from '~/composables/useTheme.ts?raw'
import envCode from '~/utils/env.ts?raw'
import formatCode from '~/utils/format.ts?raw'
import storageCode from '~/utils/storage.ts?raw'
import validateCode from '~/utils/validate.ts?raw'
import mittCode from '~/plugins/mitt.js?raw'
import persistCode from '~/plugins/persist.client.ts?raw'
import chartCode from '~/plugins/chart.js?raw'
import configCode from '~/plugins/config.client.ts?raw'
import aosCode from '~/plugins/aos.client.js?raw'
import appStoreCode from '~/stores/app.ts?raw'
import userStoreCode from '~/stores/user.ts?raw'
import authServerCode from '~/server/utils/auth.ts?raw'
import responseCode from '~/server/utils/response.ts?raw'
import siteCode from '~/server/utils/site.ts?raw'
import usersServerCode from '~/server/utils/users.ts?raw'
import authMiddlewareCode from '~/middleware/auth.global.ts?raw'

useSeo({ title: '封装方法', description: 'Nuxt3 Template 全部 JS/TS 封装方法一览' })

interface SourceModule {
  title: string
  tag: string
  file: string
  desc: string
  exports: string[]
  code: string
  codeTitle?: string
}

interface SourceGroup {
  title: string
  desc: string
  modules: SourceModule[]
}

const groups: SourceGroup[] = [
  {
    title: '请求与接口模块',
    desc: '$fetch 统一封装与按业务拆分的接口方法',
    modules: [
      {
        title: '$fetch 请求封装',
        tag: 'request',
        file: 'api/request.ts',
        desc: '统一 baseURL、SSR Cookie / 客户端 Bearer、响应解包、GET 去重、错误提示与 401 跳转',
        exports: [
          'request<T>()',
          'http.get()',
          'http.post()',
          'http.put()',
          'http.delete()',
          'http.patch()',
          'ApiError'
        ],
        code: requestCode
      },
      {
        title: '登录接口',
        tag: 'auth',
        file: 'api/modules/auth.ts',
        desc: '登录、获取当前用户、退出登录三个接口方法',
        exports: ['loginApi(payload)', 'meApi()', 'logoutApi()'],
        code: authApiCode
      },
      {
        title: '用户接口',
        tag: 'user',
        file: 'api/modules/user.ts',
        desc: '用户分页列表、详情、新增、更新与删除',
        exports: [
          'getUserList(query)',
          'getUserDetail(id)',
          'createUser(payload)',
          'updateUser(id, payload)',
          'deleteUser(id)'
        ],
        code: userApiCode
      },
      {
        title: '统计接口',
        tag: 'stats',
        file: 'api/modules/stats.ts',
        desc: '首页仪表盘统计数据',
        exports: ['getDashboardStats()'],
        code: statsApiCode
      }
    ]
  },
  {
    title: '组合式函数',
    desc: 'composables 自动导入，覆盖请求状态、分页列表、鉴权与主题',
    modules: [
      {
        title: 'useRequest',
        tag: '请求状态',
        file: 'composables/useRequest.ts',
        desc: '统一 loading / error / data，支持 run 与 refresh',
        exports: ['useRequest(handler, options)', 'data', 'error', 'loading', 'run()', 'refresh()'],
        code: useRequestCode
      },
      {
        title: 'usePaginatedList',
        tag: '分页列表',
        file: 'composables/usePaginatedList.ts',
        desc: '分页、加载更多、刷新与每页条数切换',
        exports: [
          'page',
          'pageSize',
          'list',
          'total',
          'hasMore',
          'load()',
          'loadMore()',
          'refresh()',
          'onPageChange()',
          'onSizeChange()'
        ],
        code: usePaginatedListCode
      },
      {
        title: 'useTable',
        tag: '表格页',
        file: 'composables/useTable.ts',
        desc: '在分页列表基础上增加多选与弹窗表单状态',
        exports: [
          'selection',
          'onSelectionChange(rows)',
          'dialogVisible',
          'editing',
          'openCreate()',
          'openEdit(row)',
          'closeDialog()'
        ],
        code: useTableCode
      },
      {
        title: 'useAuth',
        tag: '登录态',
        file: 'composables/useAuth.ts',
        desc: 'token 存 Cookie（SSR 可读），登录 / 登出 / 获取用户 / 角色判断',
        exports: [
          'token',
          'user',
          'roles',
          'isLoggedIn',
          'hasRole(role)',
          'login(payload)',
          'fetchUser()',
          'logout(redirect?)'
        ],
        code: useAuthCode
      },
      {
        title: 'usePermission',
        tag: '权限',
        file: 'composables/usePermission.ts',
        desc: '基于角色的权限判断，admin 拥有全部权限',
        exports: ['hasPermission(permission)'],
        code: usePermissionCode
      },
      {
        title: 'useSeo',
        tag: 'SEO',
        file: 'composables/useSeo.ts',
        desc: '统一 title / description / Open Graph / canonical / JSON-LD',
        exports: ['useSeo(options)'],
        code: useSeoCode
      },
      {
        title: 'useTheme',
        tag: '主题',
        file: 'composables/useTheme.ts',
        desc: '深浅色切换，cookie 持久化，与 Ant Design Vue 联动',
        exports: ['mode', 'isDark', 'setMode(mode)', 'toggle()', 'initTheme()'],
        code: useThemeCode
      }
    ]
  },
  {
    title: '工具函数',
    desc: 'utils 目录：格式化、校验、存储与环境判断，SSR 安全',
    modules: [
      {
        title: '格式化',
        tag: 'format',
        file: 'utils/format.ts',
        desc: '时间、金额、数字格式化，文本截断与手机号脱敏',
        exports: [
          'formatDateTime(value, withTime?)',
          'formatMoney(value, digits?, symbol?)',
          'formatNumber(value, digits?)',
          'truncate(text, length?, suffix?)',
          'maskPhone(phone)'
        ],
        code: formatCode
      },
      {
        title: '校验',
        tag: 'validate',
        file: 'utils/validate.ts',
        desc: '邮箱、手机号与必填校验',
        exports: ['isEmail(value)', 'isPhone(value)', 'required(value)'],
        code: validateCode
      },
      {
        title: '本地存储',
        tag: 'storage',
        file: 'utils/storage.ts',
        desc: 'SSR 安全的 localStorage 封装，自动 JSON 序列化',
        exports: ['storage.get(key, fallback?)', 'storage.set(key, value)', 'storage.remove(key)'],
        code: storageCode
      },
      {
        title: '环境判断',
        tag: 'env',
        file: 'utils/env.ts',
        desc: '基于 import.meta 的 isDev / isProd 判断',
        exports: ['isDev()', 'isProd()'],
        code: envCode
      }
    ]
  },
  {
    title: '插件',
    desc: 'Nuxt 插件在启动时注入能力或执行副作用',
    modules: [
      {
        title: '事件总线',
        tag: 'mitt',
        file: 'plugins/mitt.js',
        desc: '创建 mitt 实例并通过 nuxtApp.provide 注入为 $emitter',
        exports: ['$emitter.on()', '$emitter.off()', '$emitter.emit()'],
        code: mittCode
      },
      {
        title: 'Pinia 持久化',
        tag: 'persist',
        file: 'plugins/persist.client.ts',
        desc: '客户端挂载后水合 app store，并订阅变更写入 localStorage',
        exports: ['app:mounted 水合', '$subscribe 持久化'],
        code: persistCode
      },
      {
        title: 'ECharts 按需注册',
        tag: 'chart',
        file: 'plugins/chart.js',
        desc: '注册 Canvas 渲染器、常用图表与组件，避免全量引入',
        exports: ['echarts/core use() 注册'],
        code: chartCode
      },
      {
        title: '运行时配置校验',
        tag: 'config',
        file: 'plugins/config.client.ts',
        desc: '客户端再次校验 runtimeConfig.public，开发环境缺失变量立即暴露',
        exports: ['publicConfigSchema.safeParse()'],
        code: configCode
      },
      {
        title: 'AOS 滚动动画',
        tag: 'aos',
        file: 'plugins/aos.client.js',
        desc: '应用挂载后初始化 AOS，并注入 $aos',
        exports: ['$aos', 'AOS.init()'],
        code: aosCode
      }
    ]
  },
  {
    title: '状态管理',
    desc: 'Pinia 组合式 Store',
    modules: [
      {
        title: '应用 UI Store',
        tag: 'app',
        file: 'stores/app.ts',
        desc: '侧边栏折叠与最近搜索词（由 persist 插件持久化）',
        exports: [
          'sidebarCollapsed',
          'recentKeywords',
          'toggleSidebar()',
          'addKeyword(keyword)',
          'clearKeywords()'
        ],
        code: appStoreCode
      },
      {
        title: '用户 Store',
        tag: 'user',
        file: 'stores/user.ts',
        desc: '保存展示用的用户资料，token 由 useAuth 管理',
        exports: ['profile', 'setProfile(value)', 'reset()'],
        code: userStoreCode
      }
    ]
  },
  {
    title: '服务端与共享',
    desc: 'Nitro 服务端工具、共享 Zod Schema 与路由守卫',
    modules: [
      {
        title: '会话鉴权',
        tag: 'server',
        file: 'server/utils/auth.ts',
        desc: 'HMAC 签名 token 的生成、读取与校验，兼容 Bearer 与 Cookie',
        exports: ['createSessionToken(event)', 'getAuthToken(event)', 'isAuthenticated(event)'],
        code: authServerCode
      },
      {
        title: '统一响应',
        tag: 'server',
        file: 'server/utils/response.ts',
        desc: '统一 { code, message, data } 响应结构',
        exports: ['ok(data, message?)', 'fail(message, code?)'],
        code: responseCode
      },
      {
        title: '站点地址',
        tag: 'server',
        file: 'server/utils/site.ts',
        desc: '优先读取配置的站点地址，未配置时回退到当前请求 host',
        exports: ['getSiteUrl(event)'],
        code: siteCode
      },
      {
        title: '用户数据',
        tag: 'server',
        file: 'server/utils/users.ts',
        desc: '内存用户数据的查询与增删改（仅模板演示）',
        exports: [
          'getUsers()',
          'findUser(id)',
          'createUserRecord(payload)',
          'updateUserRecord(id, payload)',
          'deleteUserRecord(id)'
        ],
        code: usersServerCode
      },
      {
        title: '共享 Schema',
        tag: 'shared',
        file: 'shared/schema.ts',
        desc: '客户端类型推断与服务端入参校验，含三个校验辅助方法',
        exports: [
          'userQuerySchema',
          'createUserSchema',
          'updateUserSchema',
          'loginSchema',
          'readValidatedBody()',
          'getValidatedQuery()',
          'getValidatedParam()'
        ],
        codeTitle: '使用方式',
        code: `// 服务端接口内校验入参
const query = getValidatedQuery(event, userQuerySchema)
const body = await readValidatedBody(event, createUserSchema)`
      },
      {
        title: '公开配置 Schema',
        tag: 'shared',
        file: 'shared/config-schema.ts',
        desc: '运行时公开配置校验，缺失关键变量直接暴露',
        exports: ['publicConfigSchema'],
        codeTitle: '使用方式',
        code: `const result = publicConfigSchema.safeParse(config.public)
if (!result.success) console.warn(result.error.issues)`
      },
      {
        title: '全局路由守卫',
        tag: 'middleware',
        file: 'middleware/auth.global.ts',
        desc: 'requiresAuth 页面未登录跳转登录页，已登录访问登录页跳回首页',
        exports: ['defineNuxtRouteMiddleware'],
        code: authMiddlewareCode
      }
    ]
  }
]

const totalModules = groups.reduce((sum, group) => sum + group.modules.length, 0)
const totalExports = groups.reduce(
  (sum, group) => sum + group.modules.reduce((count, item) => count + item.exports.length, 0),
  0
)
</script>

<style scoped>
.inline-code {
  padding: 1px 6px;
  border-radius: 4px;
  background: #f3f4f6;
  color: #15803d;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
}
</style>
