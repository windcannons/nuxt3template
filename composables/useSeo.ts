export interface SeoOptions {
  title?: string
  description?: string
  image?: string
  /** 私有页面（登录/用户管理等）设置为 true，禁止搜索引擎收录 */
  noindex?: boolean
  type?: 'website' | 'article'
}

/**
 * 页面 SEO 统一设置
 */
export function useSeo(options: SeoOptions = {}) {
  const config = useRuntimeConfig()
  const appName = config.public.appName as string
  const requestUrl = useRequestURL()

  // 优先使用配置的站点地址（NUXT_PUBLIC_SITE_URL），未配置时回退到当前请求域名
  const siteUrl = ((config.public.siteUrl as string) || requestUrl.origin).replace(/\/+$/, '')
  const canonical = `${siteUrl}${requestUrl.pathname}`

  // 优先页面指定，其次使用配置的默认分享图
  const rawImage = options.image || (config.public.ogImage as string)
  const image = rawImage
    ? rawImage.startsWith('http')
      ? rawImage
      : `${siteUrl}${rawImage}`
    : undefined

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title ? `${options.title} | ${appName}` : appName,
    ogDescription: options.description,
    ogImage: image,
    ogUrl: canonical,
    ogType: options.type || 'website',
    ogSiteName: appName,
    ogLocale: 'zh_CN',
    twitterCard: 'summary_large_image',
    twitterTitle: options.title ? `${options.title} | ${appName}` : appName,
    twitterDescription: options.description,
    twitterImage: image,
    // 私有页禁止收录
    robots: options.noindex ? 'noindex, nofollow' : undefined
  })

  // 站点级结构化数据，便于搜索引擎识别站点名称与入口
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: appName,
    url: siteUrl
  }).replace(/</g, '\\u003c')

  useHead({
    link: [{ rel: 'canonical', href: canonical }],
    script: [{ type: 'application/ld+json', innerHTML: jsonLd }]
  })
}
