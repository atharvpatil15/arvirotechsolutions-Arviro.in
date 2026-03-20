import { client } from '../sanity/lib/client';
import { groq } from 'next-sanity';
import TestimonialsClient from './TestimonialsClient';

export default async function Testimonials() {
  const query = groq`*[_type == "testimonial"] | order(_createdAt desc) {
    _id,
    name,
    role,
    company,
    quote,
    rating
  }`;

  let testimonials = [];
  
  try {
    testimonials = await client.fetch(query, {}, { next: { revalidate: 60 } });
  } catch (error) {
    console.error("Failed to fetch testimonials from Sanity:", error);
  }

  // If no testimonials exist in Sanity, return null to hide the section entirely
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return <TestimonialsClient testimonials={testimonials} />;
}
