export interface SeoOptions {
  title?: string
  description?: string
  image?: string
}

/**
 * 页面 SEO 统一设置
 */
export function useSeo(options: SeoOptions = {}) {
  const config = useRuntimeConfig()
  const appName = config.public.appName

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title ? `${options.title} | ${appName}` : appName,
    ogDescription: options.description,
    ogImage: options.image,
    twitterCard: 'summary_large_image'
  })
}
