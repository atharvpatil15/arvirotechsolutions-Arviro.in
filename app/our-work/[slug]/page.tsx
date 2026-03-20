import { client } from '../../../sanity/lib/client';
import { groq } from 'next-sanity';
import ProjectShowcase from '@/components/ProjectShowcase';
import { notFound } from 'next/navigation';

export const revalidate = 60;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Fetch the specific project based on the slug
  const query = groq`*[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    category,
    year,
    tagline,
    challenge,
    strategy,
    stats,
    liveUrl,
    "images": images[].asset->url
  }`;

  const project = await client.fetch(query, { slug });

  // If no project is found, return a 404 page
  if (!project) {
    notFound();
  }

  return <ProjectShowcase project={project} />;
}
