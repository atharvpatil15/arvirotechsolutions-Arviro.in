import Hero from '@/components/Hero';
import WhyChooseUs from '@/components/WhyChooseUs';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import { client } from '@/sanity/lib/client';
import { groq } from 'next-sanity';

export const revalidate = 60;

export default async function Home() {
  const query = groq`*[_type == "siteSettings"][0].stats`;
  const stats = await client.fetch(query);

  return (
    <div className="min-h-screen bg-[#F6F0E9] relative font-sans">
      <main className="w-full">
        <Hero stats={stats} />
        <WhyChooseUs />
        <Services />
        <Testimonials />
        <Contact stats={stats} />
      </main>
    </div>
  );
}