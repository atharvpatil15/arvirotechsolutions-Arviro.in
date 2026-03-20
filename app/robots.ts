import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://www.arviro.in'
  
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/studio/', // Hide the Sanity Studio from search engines
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
