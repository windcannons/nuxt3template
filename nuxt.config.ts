import Components from 'unplugin-vue-components/vite'
// Ant Design Vue 组件映射到各自的模块入口，避免引入 es/index 导致 dev 预构建打包整个组件库
const antdComponents: Record<string, { from: string; name?: string }> = {
  AConfigProvider: { from: 'ant-design-vue/es/config-provider' },
  AButton: { from: 'ant-design-vue/es/button' },
  ACheckbox: { from: 'ant-design-vue/es/checkbox' },
  ADescriptions: { from: 'ant-design-vue/es/descriptions' },
  ADescriptionsItem: { from: 'ant-design-vue/es/descriptions', name: 'DescriptionsItem' },
  ADropdown: { from: 'ant-design-vue/es/dropdown' },
  AForm: { from: 'ant-design-vue/es/form' },
  AFormItem: { from: 'ant-design-vue/es/form', name: 'FormItem' },
  AInput: { from: 'ant-design-vue/es/input' },
  AInputPassword: { from: 'ant-design-vue/es/input', name: 'InputPassword' },
  AMenu: { from: 'ant-design-vue/es/menu' },
  AMenuItem: { from: 'ant-design-vue/es/menu', name: 'MenuItem' },
  AMenuDivider: { from: 'ant-design-vue/es/menu', name: 'MenuDivider' },
  AModal: { from: 'ant-design-vue/es/modal' },
  APagination: { from: 'ant-design-vue/es/pagination' },
  ARadio: { from: 'ant-design-vue/es/radio' },
  ARadioGroup: { from: 'ant-design-vue/es/radio', name: 'RadioGroup' },
  ASelect: { from: 'ant-design-vue/es/select' },
  ASelectOption: { from: 'ant-design-vue/es/select', name: 'SelectOption' },
  ATable: { from: 'ant-design-vue/es/table' },
  ATag: { from: 'ant-design-vue/es/tag' }
}

const antdModules = [...new Set(Object.values(antdComponents).map((item) => item.from))]

// 站点地址：sitemap / robots 需要绝对地址，且静态生成时需在构建期确定
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || '').replace(/\/+$/, '')

// 应用名称：支持通过 .env 的 NUXT_PUBLIC_APP_NAME 覆盖
const appName = process.env.NUXT_PUBLIC_APP_NAME || 'Nuxt3 Template'

export default defineNuxtConfig({
  // 启用 SSR，服务端渲染 + Nitro 接口（mock 数据）均可使用
  // 如需纯静态部署，使用 pnpm generate，并在 nitro.prerender 中补充路由
  ssr: true,

  devtools: {
    enabled: true
  },

  telemetry: false,

  app: {
    head: {
      title: appName,
      titleTemplate: `%s | ${appName}`,
      htmlAttrs: {
        lang: 'zh-CN'
      },
      meta: [
        { charset: 'utf-8' },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1'
        },
        {
          name: 'description',
          content: '基于 Nuxt3 + TypeScript + UnoCSS + Ant Design Vue 的开箱即用初始化模板'
        },
        {
          name: 'theme-color',
          content: '#16a34a'
        }
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    },
    pageTransition: {
      name: 'page',
      mode: 'out-in'
    }
  },

  // 全局样式
  css: ['ant-design-vue/dist/reset.css', 'aos/dist/aos.css', '~/assets/css/index.less'],

  // Nuxt 模块：官方 Pinia / i18n / UnoCSS / VueUse
  modules: ['@vueuse/nuxt', '@unocss/nuxt', '@pinia/nuxt', '@nuxtjs/i18n'],

  vite: {
    plugins: [
      // Ant Design Vue 组件按需自动引入（a-xxx 前缀）
      Components({
        dirs: [],
        dts: false,
        resolvers: [(name: string) => antdComponents[name]]
      })
    ],
    optimizeDeps: {
      // 显式预构建体积较大的依赖，避免 dev 启动时边发现边打包
      include: [
        ...antdModules,
        'ant-design-vue/es/theme',
        'ant-design-vue/es/locale/zh_CN',
        'ant-design-vue/es/message',
        'ant-design-vue/es/modal',
        '@ant-design/icons-vue/es/icons/UserOutlined',
        '@ant-design/icons-vue/es/icons/LockOutlined',
        '@ant-design/icons-vue/es/icons/PlusOutlined',
        '@ant-design/icons-vue/es/icons/SearchOutlined',
        '@ant-design/icons-vue/es/icons/BulbOutlined',
        '@ant-design/icons-vue/es/icons/BulbFilled',
        '@ant-design/icons-vue/es/icons/AppstoreOutlined',
        '@ant-design/icons-vue/es/icons/FileTextOutlined',
        'echarts/core',
        'echarts/charts',
        'echarts/components',
        'echarts/renderers',
        'echarts/features',
        'vue-echarts',
        'swiper',
        'swiper/modules',
        'aos',
        'mitt'
      ]
    }
  },

  postcss: {
    plugins: {
      autoprefixer: {
        overrideBrowserslist: ['last 2 versions', '> 1%', 'not dead', 'not ie 11']
      }
    }
  },

  // 运行时配置，通过 .env 覆盖：NUXT_PUBLIC_API_BASE / NUXT_PUBLIC_SITE_URL
  runtimeConfig: {
    // 演示登录账号（仅服务端可见，不要加 public）
    // 开发环境未配置时回退为 admin / 123456，生产环境必须通过环境变量显式配置
    mockAuthUser: '',
    mockAuthPassword: '',
    // 会话 token 的 HMAC 签名密钥，生产环境必须配置（NUXT_SESSION_SECRET）
    sessionSecret: '',
    public: {
      appName,
      apiBase: '',
      apiSuccessCode: 200,
      // 响应包装字段名，适配 { code, message, data } 之外的约定（如 msg / timestamp）
      apiCodeField: process.env.NUXT_PUBLIC_API_CODE_FIELD || 'code',
      apiMessageField: process.env.NUXT_PUBLIC_API_MESSAGE_FIELD || 'message',
      apiDataField: process.env.NUXT_PUBLIC_API_DATA_FIELD || 'data',
      // 站点绝对地址，用于 canonical / sitemap / robots；部署时通过 NUXT_PUBLIC_SITE_URL 覆盖
      siteUrl: '',
      // 默认社交分享图，页面可用 useSeo({ image }) 覆盖
      ogImage: '/og-image.png'
    }
  },

  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'zh',
    langDir: 'locales',
    lazy: false,
    locales: [
      { code: 'zh', language: 'zh-CN', name: '中文', file: 'zh.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' }
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      alwaysRedirect: false,
      fallbackLocale: 'zh'
    }
  },

  pinia: {
    storesDirs: ['./stores/**']
  },

  // 静态生成时预渲染 SEO 入口文件（仅在配置了 NUXT_PUBLIC_SITE_URL 时才有意义）
  nitro: {
    // ant-design-vue 以无扩展名子路径引用图标，图标包与其 babel 运行时辅助需内联打包
    externals: {
      inline: ['@ant-design/icons-vue', '@ant-design/icons-svg', '@babel/runtime', 'lodash-es']
    },
    prerender: {
      routes: siteUrl ? ['/sitemap.xml', '/robots.txt'] : []
    },
    // 生产部署启用 gzip + brotli，减少静态资源体积
    compressPublicAssets: true,
    // 给静态资源加长期缓存，CDN 友好
    routeRules: {
      '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/build/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/sitemap.xml': { headers: { 'cache-control': 'public, max-age=3600' } },
      '/robots.txt': { headers: { 'cache-control': 'public, max-age=3600' } }
    }
  },

  typescript: {
    strict: false,
    typeCheck: false
  },

  vue: {
    compilerOptions: {
      comments: false
    }
  },

  devServer: {
    host: '0.0.0.0',
    port: 8090
  },

  compatibilityDate: '2026-12-07'
})
