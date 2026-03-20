import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';
import AboutClient from './AboutClient';

export const revalidate = 60;

export default async function AboutPage() {
  const query = groq`*[_type == "siteSettings"][0].stats`;
  const stats = await client.fetch(query);

  return <AboutClient stats={stats} />;
}
