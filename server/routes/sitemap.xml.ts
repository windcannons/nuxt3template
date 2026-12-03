// 仅收录公开页面，登录/用户管理/个人中心等私有页不进入 sitemap
const routes = ['/', '/components']

export default defineEventHandler((event) => {
  const siteUrl = getSiteUrl(event)

  const urls = routes.map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`).join('\n')

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    ''
  ].join('\n')
})
