export default defineNuxtConfig({
  // 启用 SSR，服务端渲染 + Nitro 接口（mock 数据）均可使用
  // 如需纯静态部署，使用 pnpm generate，并在 nitro.prerender 中补充路由
  ssr: true,

  devtools: {
    enabled: false
  },

  telemetry: false,

  app: {
    head: {
      title: 'Nuxt3 Template',
      titleTemplate: '%s | Nuxt3 Template',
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
          content: '基于 Nuxt3 + TypeScript + UnoCSS + Element Plus 的开箱即用初始化模板'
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
  css: [
    'aos/dist/aos.css',
    'element-plus/dist/index.css',
    'element-plus/theme-chalk/dark/css-vars.css',
    '~/assets/css/index.less'
  ],

  // Nuxt 模块：官方 Pinia / i18n / UnoCSS / VueUse
  modules: [
    '@vueuse/nuxt',
    '@unocss/nuxt',
    '@pinia/nuxt',
    '@nuxtjs/i18n'
  ],

  build: {
    transpile: [/echarts/]
  },

  postcss: {
    plugins: {
      autoprefixer: {
        overrideBrowserslist: ['last 2 versions', '> 1%', 'not dead', 'not ie 11']
      }
    }
  },

  // 运行时配置，通过 .env 覆盖：NUXT_PUBLIC_API_BASE
  runtimeConfig: {
    public: {
      appName: 'Nuxt3 Template',
      apiBase: ''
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
  }
})
