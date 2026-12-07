# Nuxt3 Template

基于 **Nuxt 3 + TypeScript + UnoCSS + Ant Design Vue + Pinia + @nuxtjs/i18n** 的开箱即用初始化模板。
内置请求层、鉴权、分页列表、CRUD 示例、Mock 接口、暗色主题、SEO 与工程化配置，可直接作为新项目起点。

## 技术栈

| 分类        | 选型                                                   |
| ----------- | ------------------------------------------------------ |
| 框架        | Nuxt 3（SSR / Nitro）                                  |
| 语言        | TypeScript                                             |
| 样式        | UnoCSS + Less（仅全局基础样式）                        |
| 组件库      | Ant Design Vue 4（`unplugin-vue-components` 按需引入） |
| 状态        | Pinia（`@pinia/nuxt`）                                 |
| 国际化      | `@nuxtjs/i18n` + vue-i18n                              |
| 图表 / 轮播 | ECharts + vue-echarts / Swiper 11                      |
| 工具        | VueUse、AOS、mitt                                      |
| 质量        | ESLint + Prettier + Vitest + GitHub Actions            |

## 环境要求

- Node.js >= 20（推荐 20 LTS）
- 包管理器：**pnpm 9**（已在 `package.json` 的 `packageManager` 字段锁定版本，可用 corepack 自动对齐；仓库使用 `pnpm-lock.yaml`，请勿混用 npm）

## 快速开始

```bash
pnpm install
cp .env.example .env   # Windows: copy .env.example .env
pnpm dev               # 默认 http://localhost:8090
```

生产构建与预览：

```bash
pnpm build
pnpm preview           # 或 pnpm start
```

纯静态部署：

```bash
pnpm generate
```

> 注意：`generate` 会把页面预渲染为静态文件，`server/api` 的 Mock 接口不会随静态产物部署。
> 若使用纯静态部署，请将 `runtimeConfig.public.apiBase` 指向真实后端，并在需要预渲染的页面中改用
> `routeRules.prerender` 或在 `nuxt.config.ts` 中配置 `nitro.prerender.routes`。

## 环境变量

| 变量                                                                                          | 说明                                                              | 默认值                         |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------ |
| `NUXT_PUBLIC_API_BASE`                                                                        | 接口基础地址，留空表示同源（走 Nitro Mock 接口）                  | 空                             |
| `NUXT_PUBLIC_API_SUCCESS_CODE`                                                                | 接口响应的成功 code，请求层据此解包 `{ code, message, data }`     | `200`                          |
| `NUXT_PUBLIC_API_CODE_FIELD` / `NUXT_PUBLIC_API_MESSAGE_FIELD` / `NUXT_PUBLIC_API_DATA_FIELD` | 响应包装字段名，适配 `{ code, msg, data }` 等约定                 | `code` / `message` / `data`    |
| `NUXT_PUBLIC_APP_NAME`                                                                        | 应用名称，用于页面标题                                            | `Nuxt3 Template`               |
| `NUXT_PUBLIC_SITE_URL`                                                                        | 站点绝对地址，用于 canonical / sitemap / robots，部署时填真实域名 | 空（回退请求 host）            |
| `NUXT_PUBLIC_OG_IMAGE`                                                                        | 默认社交分享图                                                    | `/og-image.png`                |
| `NUXT_MOCK_AUTH_USER` / `NUXT_MOCK_AUTH_PASSWORD`                                             | Mock 登录账号（仅服务端可见），生产环境必须显式配置               | 仅 dev 回退 `admin` / `123456` |
| `NUXT_SESSION_SECRET`                                                                         | 会话 token 的 HMAC 签名密钥，生产环境必须配置                     | 空（生产未配置则无法登录）     |

> 服务端变量不要加 `NUXT_PUBLIC_` 前缀，否则会被打包进客户端。

变量通过 `nuxt.config.ts` 的 `runtimeConfig` 读取，代码中统一使用：

```ts
const config = useRuntimeConfig()
config.public.apiBase
```

## 目录结构

```
.
├── api/                    # 接口层
│   ├── request.ts          # 统一请求封装（解包/鉴权/去重/401）
│   └── modules/            # 按业务拆分的接口（auth/user/stats）
├── app/                    # Nuxt app 配置（router.options.ts）
├── assets/css/             # 全局基础样式
├── components/
│   ├── Header.vue          # 顶部导航
│   └── app/                # 基础组件库（AppButton/AppTable/AppModal/...）
├── composables/            # 组合式函数（自动导入）
│   ├── useRequest.ts
│   ├── usePaginatedList.ts
│   ├── useTable.ts
│   ├── useAuth.ts
│   ├── usePermission.ts
│   ├── useTheme.ts
│   └── useSeo.ts
├── layouts/                # default / admin / auth
├── locales/                # zh.json / en.json
├── middleware/
│   └── auth.global.ts      # 全局路由守卫
├── pages/
│   ├── index.vue           # 模板介绍首页（Hero / 亮点 / 技术栈 / 快速上手）
│   ├── login.vue           # 登录页
│   ├── users/index.vue     # 用户 CRUD 示例
│   ├── users/[id].vue      # 用户详情
│   ├── components.vue      # 基础组件演示
│   └── mine.vue            # 个人中心
├── plugins/                # aos / chart / mitt / persist
├── server/
│   ├── api/                # Nitro Mock 接口
│   ├── routes/             # robots.txt / sitemap.xml
│   └── utils/              # 响应封装、内存数据、鉴权工具
├── stores/                 # Pinia（user / app）
├── tests/                  # Vitest 单元测试
├── utils/                  # format / storage / validate（自动导入）
├── error.vue               # 全局错误页（404/500）
└── nuxt.config.ts
```

## 页面与路由

| 路由          | 布局    | 说明                                                         |
| ------------- | ------- | ------------------------------------------------------------ |
| `/`           | default | 模板介绍首页：Hero、核心亮点、快速体验入口、技术栈、上手命令 |
| `/login`      | auth    | 登录页，演示账号 `admin / 123456`                            |
| `/users`      | admin   | 用户 CRUD：查询、分页、新增、编辑、删除（需登录）            |
| `/users/:id`  | admin   | 用户详情（需登录）                                           |
| `/components` | default | 基础组件演示                                                 |
| `/mine`       | default | 个人中心：主题、语言、持久化示例                             |

路由为 `pages/` 约定式自动生成。
`app/router.options.ts` 仅自定义了 `scrollBehavior`，**不要**在其中覆盖 `routes`，否则所有自动路由都会失效。

## 请求层

`api/request.ts` 提供 `http.get/post/put/delete`，统一处理：

- `baseURL` 读取 `runtimeConfig.public.apiBase`
- 服务端透传 Cookie，客户端自动注入 `Authorization: Bearer <token>`
- 统一解包 `{ code, message, data }`，`code !== 200` 抛出 `ApiError`
- 客户端统一弹出错误提示（401 除外），业务页无需重复 `message.error`；传 `silent: true` 可关闭
- 401 自动清除 token 并跳转 `/login`
- GET 请求默认去重（相同 method + url + query 复用进行中的 Promise）

示例：

```ts
import { http } from '~/api/request'

interface User {
  id: number
  nickname: string
}

const user = await http.get<User>('/api/users/1')
await http.post('/api/users', { nickname: '张三' })
```

接口按业务拆分到 `api/modules/*.ts`，页面只引入模块函数，不直接写 URL。

## 常用 Composables

### useRequest

通用异步请求状态管理：

```ts
const { data, loading, error, run, refresh } = useRequest(() => getDashboardStats())
await run()
```

### usePaginatedList / useTable

分页列表与表格 CRUD 通用逻辑：

```ts
const { list, total, page, pageSize, loading, load, onPageChange, onSizeChange } = usePaginatedList(
  (query) => getUserList(query as any),
  {
    immediate: true,
    params: () => ({ keyword: keyword.value })
  }
)

const table = useTable(getUserList, { immediate: true })
table.openCreate()
table.openEdit(row)
table.closeDialog()
```

### useAuth / usePermission

```ts
const { isLoggedIn, user, roles, login, logout, fetchUser, hasRole } = useAuth()
const { hasPermission } = usePermission()

await login({ username: 'admin', password: '123456' })
hasPermission('user:edit')
```

- token 存于 Cookie（SSR 可读，供路由守卫使用），使用 `NUXT_SESSION_SECRET` 做 HMAC 签名，伪造的 Cookie 无法通过服务端鉴权
- 用户资料存于 Pinia `stores/user.ts`
- Mock 登录账号在开发环境缺省为 `admin` / `123456`；生产环境必须配置 `NUXT_MOCK_AUTH_USER`、`NUXT_MOCK_AUTH_PASSWORD`、`NUXT_SESSION_SECRET`，未配置时登录接口返回 501
- Mock 登录的 Cookie 未设置 `httpOnly`，仅为演示；生产环境建议改为 `httpOnly` + 服务端 Session（或由后端下发 token）

### useTheme / useSeo

```ts
const { isDark, toggle, setMode } = useTheme()
useSeo({ title: '用户管理', description: '...' })
```

- 主题基于 `html.dark`，同时通过 `ConfigProvider` 联动 Ant Design Vue 暗色算法
- 主题持久化到 Cookie，首屏 SSR 不闪烁

## 基础组件

位于 `components/app/`，已由 Nuxt 自动导入：

| 组件                               | 说明                                        |
| ---------------------------------- | ------------------------------------------- |
| `AppButton`                        | 按钮，支持 variant / size / loading / block |
| `AppModal`                         | 基于 a-modal 的弹窗                         |
| `AppTable`                         | 基于 a-table 的表格，支持列配置与自定义插槽 |
| `AppPagination`                    | 分页器                                      |
| `AppSearchBar`                     | 查询表单容器（查询 / 重置）                 |
| `AppEmpty` / `AppLoading`          | 空状态 / 加载态                             |
| `AppChart`                         | ECharts 封装（自适应、按需注册图表）        |
| `AppSwiper`                        | Swiper 轮播封装                             |
| `AppImage`                         | 图片组件，加载失败自动兜底头像              |
| `AppThemeToggle` / `AppLangSwitch` | 主题 / 语言切换                             |

## 状态与持久化

- `stores/user.ts`：用户资料（不持久化，避免 SSR 水合不一致）
- `stores/app.ts`：侧边栏、最近搜索等 UI 状态
- `plugins/persist.client.ts`：在 `app:mounted` 后水合 / 订阅 `app` store 并写入 localStorage

如需持久化其他 store，可扩展该插件或在对应 store 中接入自己的持久化方案。

## 国际化

- 语言包：`locales/zh.json`、`locales/en.json`
- 配置：`nuxt.config.ts` 的 `i18n` 字段（`strategy: 'no_prefix'`）
- 使用：

```vue
<script setup lang="ts">
const { t, locale } = useI18n()
</script>

<template>{{ t('nav.home') }}</template>
```

## 鉴权与路由守卫

- 需要登录的页面声明：

```ts
definePageMeta({ requiresAuth: true, layout: 'admin' })
```

- `middleware/auth.global.ts` 会检查 Cookie 中的 `token`，未登录跳转 `/login?redirect=...`
- 已登录访问 `/login` 自动跳回首页

## Mock 接口

| 方法   | 路径               | 说明                             |
| ------ | ------------------ | -------------------------------- |
| POST   | `/api/auth/login`  | 登录，返回 token 与用户信息      |
| GET    | `/api/auth/me`     | 获取当前用户                     |
| POST   | `/api/auth/logout` | 退出登录                         |
| GET    | `/api/users`       | 用户列表（分页 / 关键词 / 状态） |
| POST   | `/api/users`       | 新增用户                         |
| GET    | `/api/users/:id`   | 用户详情                         |
| PUT    | `/api/users/:id`   | 更新用户                         |
| DELETE | `/api/users/:id`   | 删除用户                         |
| GET    | `/api/stats`       | 看板统计                         |

数据为内存存储，服务重启后重置，仅用于模板演示。
返回结构统一为 `{ code, message, data }`。

## 工程化

```bash
pnpm lint        # ESLint（.eslintrc.cjs）
pnpm lint:fix
pnpm format      # Prettier
pnpm typecheck   # nuxt typecheck（vue-tsc）
pnpm test        # Vitest 单元测试
pnpm build       # 生产构建
```

- CI：`.github/workflows/ci.yml`（install → lint → typecheck → test → build）
- SEO：`useSeo()` 统一输出 title / description / canonical / OG / Twitter / JSON-LD，配合 `robots.txt.ts` 与 `sitemap.xml.ts`
- 应为 `public/` 放 `favicon.ico` 等静态资源（当前引用 `/favicon.ico`，可自行替换）；`public/og-image.png` 为默认社交分享图，可用 `NUXT_PUBLIC_OG_IMAGE` 或 `useSeo({ image })` 覆盖

## 部署

### Node 服务（推荐）

```bash
pnpm build
node .output/server/index.mjs
# 或 pnpm preview
```

可通过 `PORT`、`HOST` 环境变量指定监听地址。

### 静态托管

```bash
pnpm generate
```

产物位于 `.output/public`。纯静态模式没有 Nitro 接口，请配置真实后端地址。

## 从模板初始化新项目清单

1. 修改 `package.json` 的 `name`
2. 修改 `nuxt.config.ts` 的 `app.head.title` / `runtimeConfig.public.appName`
3. 替换 `public/favicon.ico` 与品牌文案（`Header.vue`、`layouts/auth.vue`）
4. 配置 `.env` 中的 `NUXT_PUBLIC_API_BASE`，删除或保留 `server/api` Mock 接口
5. 按业务在 `api/modules/`、`stores/`、`pages/` 下新增模块
6. 在 `usePermission` 中接入真实权限码，在服务端校验登录态
7. 更新 `server/routes/sitemap.xml.ts` 的路由列表
8. 执行 `pnpm lint && pnpm typecheck && pnpm test && pnpm build`

## 已知说明

- 依赖版本已通过 `pnpm.overrides` 对齐 `vue-i18n` 与 `@intlify/*`，避免构建时导出缺失。
- 开发服务器端口在 `nuxt.config.ts` 的 `devServer.port` 中配置（默认 8090）。
