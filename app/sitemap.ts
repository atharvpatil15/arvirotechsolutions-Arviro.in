import { MetadataRoute } from 'next'
import { client } from '@/sanity/lib/client'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.arviro.in'

  // Fetch all project slugs from Sanity
  const projects = await client.fetch<{ slug: string; _updatedAt: string }[]>(
    `*[_type == "project"] { "slug": slug.current, _updatedAt }`
  )

  const projectUrls = projects.map((project) => ({
    url: `${baseUrl}/our-work/${project.slug}`,
    lastModified: new Date(project._updatedAt),
    priority: 0.64,
  }))

  const staticPages = [
    { url: `${baseUrl}/`, priority: 1.0 },
    { url: `${baseUrl}/about`, priority: 0.8 },
    { url: `${baseUrl}/our-work`, priority: 0.8 },
    { url: `${baseUrl}/services`, priority: 0.8 },
    { url: `${baseUrl}/contact`, priority: 0.8 },
    { url: `${baseUrl}/privacy`, priority: 0.8 },
    { url: `${baseUrl}/terms`, priority: 0.8 },
  ].map((page) => ({
    ...page,
    lastModified: new Date(),
  }))

  return [...staticPages, ...projectUrls]
}
