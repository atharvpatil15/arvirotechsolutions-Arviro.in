import { client } from '../../sanity/lib/client';
import OurWorkClient from './OurWorkClient';
import { groq } from 'next-sanity';

// Revalidate every 60 seconds or use a webhook
export const revalidate = 60;

export default async function OurWorkPage() {
  const query = groq`*[_type == "project"] | order(year desc) {
    _id,
    title,
    slug,
    category,
    year,
    tagline,
    description,
    "imageUrl": images[0].asset->url
  }`;

  let caseStudies = [];
  
  try {
    caseStudies = await client.fetch(query);
  } catch (error) {
    console.error("Failed to fetch projects from Sanity:", error);
  }

  // If no projects in Sanity, we can still render the page but the grid will be empty
  // or we could return null/empty state. The user said "no need to show any kind of dummy data".
  return <OurWorkClient caseStudies={caseStudies} />;
}
