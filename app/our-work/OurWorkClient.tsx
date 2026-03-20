"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const categories = ['All', 'Web', 'iOS', 'Android', 'Desktop'];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
};

interface CaseStudy {
  _id: string;
  title: string;
  description: string;
  imageUrl?: string;
  category: string;
  year: string;
  slug: {
    current: string;
  };
}

export default function OurWorkClient({ caseStudies }: { caseStudies: CaseStudy[] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredStudies = caseStudies.filter(study => 
    activeCategory === 'All' ? true : study.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-[#F6F0E9] text-[#2B180A] pt-32 pb-24 px-6 sm:px-8 lg:px-12 selection:bg-[#2B180A] selection:text-[#F6F0E9]">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="mb-12 lg:mb-16 max-w-3xl"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-10 bg-[#2B180A]/30"></span>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#2B180A]/70">Selected Work</span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl lg:text-8xl font-serif leading-[0.95] tracking-tight mb-8">
            Digital<br />
            <span className="text-[#2B180A]/40 italic">experiences.</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-lg sm:text-xl text-[#2B180A]/70 max-w-xl leading-relaxed font-light">
            We partner with ambitious brands to create digital products that drive growth and deliver measurable impact.
          </motion.p>
        </motion.div>

        {/* Filter Categories */}
        {caseStudies.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-2 sm:gap-4 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium cursor-pointer transition-all duration-300 ${
                  activeCategory === category 
                    ? 'bg-[#2B180A] text-[#F6F0E9] shadow-lg' 
                    : 'bg-[#E5DCD0]/40 text-[#2B180A]/70 hover:bg-[#E5DCD0] hover:text-[#2B180A]'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        )}

        {/* Case Studies Framer Style Layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 lg:gap-x-12 lg:gap-y-20"
        >
          <AnimatePresence mode='popLayout'>
            {filteredStudies.map((study) => (
              <motion.div 
                key={study._id} 
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ 
                  layout: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                  scale: { duration: 0.4 }
                }}
                className="group flex flex-col"
              >
                <Link href={`/our-work/${study.slug.current}`} className="block">
                  {/* Image Container */}
                  {(() => {
                    const isMobile = ['iOS', 'Android'].includes(study.category);
                    return (
                      <div className={cn(
                        "relative rounded-2xl overflow-hidden mb-6 bg-[#E5DCD0]/30 transition-all duration-500",
                        isMobile ? "aspect-[3/4] max-w-[400px] mx-auto" : "aspect-[4/3]"
                      )}>
                        {study.imageUrl ? (
                          <Image 
                            src={study.imageUrl} 
                            alt={study.title} 
                            fill 
                            className={cn(
                              "transition-transform duration-1000 ease-[0.16,1,0.3,1] group-hover:scale-105",
                              isMobile ? "object-contain p-6" : "object-cover"
                            )} 
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#2B180A]/20">No Image</div>
                        )}
                        {/* Subtle overlay on hover */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                        
                        {/* Floating View Project Pill - Appears on hover in the center */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-90 group-hover:scale-100 ease-out z-10 pointer-events-none">
                          <div className="bg-[#F6F0E9] text-[#2B180A] px-5 py-2.5 rounded-full font-medium text-sm tracking-wide shadow-2xl flex items-center gap-2">
                            View Project <ArrowUpRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Content Container */}
                  <div className="flex flex-col gap-3 px-1">
                    <div className="flex items-center justify-between border-b border-[#2B180A]/10 pb-3">
                      <h3 className="text-2xl sm:text-3xl font-serif text-[#2B180A] tracking-tight group-hover:text-[#2B180A]/70 transition-colors duration-300">
                        {study.title}
                      </h3>
                      <div className="w-8 h-8 rounded-full border border-[#2B180A]/20 flex items-center justify-center group-hover:bg-[#2B180A] group-hover:text-[#F6F0E9] transition-all duration-300 transform group-hover:-rotate-45">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-6 pt-1">
                      <p className="text-[#2B180A]/60 text-sm leading-relaxed sm:max-w-[70%]">
                        {study.description}
                      </p>
                      <div className="flex flex-wrap gap-2 shrink-0">
                        <span className="px-3 py-1 rounded-full border border-[#2B180A]/10 text-[10px] font-medium uppercase tracking-wider text-[#2B180A]/60">
                          {study.category}
                        </span>
                        <span className="px-3 py-1 rounded-full border border-[#2B180A]/10 text-[10px] font-medium uppercase tracking-wider text-[#2B180A]/60">
                          {study.year}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {caseStudies.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full py-24 flex flex-col items-center justify-center text-center"
          >
            <p className="text-[#2B180A]/40 text-lg italic">No projects found in the studio.</p>
          </motion.div>
        )}

        {/* Minimal CTA Section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className="mt-24 pt-24 border-t border-[#2B180A]/10 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#2B180A]/20 text-xs font-semibold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
            Available for new projects
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-tight mb-8 max-w-3xl">
            Let&apos;s build something <span className="italic text-[#2B180A]/50">extraordinary.</span>
          </h2>
          <Link
            href="/contact" 
            className="group relative inline-flex items-center justify-center px-10 py-5 bg-[#2B180A] text-[#F6F0E9] overflow-hidden rounded-full font-medium text-base transition-transform hover:scale-[1.02] duration-300"
          >
            <span className="absolute inset-0 w-full h-full bg-[#3d2410] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
            <span className="relative flex items-center gap-2">
              Start a conversation
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </span>
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
