"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { useCallback, useState, useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { cn } from '@/lib/utils';

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  }
};

interface Project {
  title?: string;
  tagline?: string;
  description?: string;
  category?: string;
  year?: string;
  liveUrl?: string;
  images?: string[];
  challenge?: string;
  strategy?: string;
  stats?: Array<{ label: string; value: string }>;
}

export default function ProjectShowcase({ project }: { project: Project }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [[activeIndex, direction], setActiveState] = useState([0, 0]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const newIndex = emblaApi.selectedScrollSnap();
    // Only update if index changed, default direction to 1 for external sync
    setActiveState((prev) => prev[0] === newIndex ? prev : [newIndex, 1]);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    // Use an effect to sync the initial state
    const initialIndex = emblaApi.selectedScrollSnap();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveState([initialIndex, 0]);
    
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
    if (!isFullScreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const nextFullScreen = () => {
    const nextIndex = (activeIndex + 1) % images.length;
    setActiveState([nextIndex, 1]);
  };

  const prevFullScreen = () => {
    const nextIndex = (activeIndex - 1 + images.length) % images.length;
    setActiveState([nextIndex, -1]);
  };

  // Variants for directional slide
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95
    })
  };

  // Close full screen on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullScreen(false);
      if (e.key === 'ArrowRight') nextFullScreen();
      if (e.key === 'ArrowLeft') prevFullScreen();
    };
    if (isFullScreen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullScreen, activeIndex]); // Added dependencies for correct closure

  // Fallback data if certain fields are not populated in Sanity
  const images = project?.images || ['/Images/landing/1.png'];
  const challengeText = project?.challenge || "No challenge description provided.";
  const strategyText = project?.strategy || "No strategy description provided.";
  const stats = project?.stats || [];
  
  // Create sentences for styling logic
  const challengeTitle = challengeText.split('.')[0] + (challengeText.includes('.') ? '.' : '');
  const challengeBody = challengeText.substring(challengeText.indexOf('.') + 1).trim();
  
  const strategyTitle = strategyText.split('.')[0] + (strategyText.includes('.') ? '.' : '');
  const strategyBody = strategyText.substring(strategyText.indexOf('.') + 1).trim();

  return (
    <div className="min-h-screen bg-[#F6F0E9] text-[#2B180A] pt-32 pb-24 px-6 sm:px-8 lg:px-12 selection:bg-[#2B180A] selection:text-[#F6F0E9]">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Navigation */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 lg:mb-12"
        >
          <Link 
            href="/our-work" 
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#2B180A]/10 hover:border-[#2B180A]/30 text-sm font-medium transition-all duration-300 hover:bg-[#E5DCD0]/50 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Work
          </Link>
        </motion.div>

        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-12 lg:mb-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
            className="lg:col-span-8 flex flex-col justify-center"
          >
            <motion.h1 
              variants={fadeUpVariants}
              className="text-4xl sm:text-6xl lg:text-7xl font-serif tracking-tight mb-4 leading-[0.95]"
            >
              {project?.title}
            </motion.h1>
            <motion.p 
              variants={fadeUpVariants}
              className="text-lg sm:text-xl text-[#2B180A]/70 font-light leading-relaxed mb-6 max-w-2xl"
            >
              {project?.tagline || project?.description}
            </motion.p>

            {project?.liveUrl && (
              <motion.div variants={fadeUpVariants} className="mb-8">
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2B180A] text-[#F6F0E9] text-sm font-medium hover:scale-105 transition-all duration-300 group"
                >
                  View Live Project
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </motion.div>
            )}
            
            <motion.div variants={fadeUpVariants} className="flex flex-wrap gap-4 pt-4 border-t border-[#2B180A]/10">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-[#2B180A]/50 mb-1">Services</span>
                <span className="text-sm font-medium">{project?.category}</span>
              </div>
              <div className="w-px h-8 bg-[#2B180A]/10 mx-4"></div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-[#2B180A]/50 mb-1">Year</span>
                <span className="text-sm font-medium">{project?.year}</span>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex items-center justify-center lg:justify-end"
          >
             {/* Simple Metric Highlight (No Shadow) */}
             {stats.length > 0 && (
               <div className="bg-transparent border border-[#2B180A]/10 p-6 rounded-[24px] w-full max-w-xs flex flex-col items-start relative overflow-hidden group hover:border-[#2B180A]/30 transition-colors duration-300">
                 <div className="absolute -right-4 -top-4 w-20 h-20 bg-[#E5DCD0] rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 <div className="text-[10px] uppercase tracking-widest font-semibold text-[#2B180A]/50 mb-4 relative z-10">Key Metric</div>
                 <div className="text-5xl font-serif tracking-tight mb-1 text-[#2B180A] relative z-10">{stats[0].value}</div>
                 <div className="text-sm font-medium text-[#2B180A]/70 relative z-10">{stats[0].label}</div>
               </div>
             )}
          </motion.div>
        </div>

        {/* Carousel Image Showcase */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full mb-16 lg:mb-24 group"
        >
          {/* Full Screen Toggle Button */}
          <button 
            onClick={toggleFullScreen}
            className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-[#F6F0E9]/90 backdrop-blur-md border border-[#2B180A]/10 flex items-center justify-center text-[#2B180A] hover:bg-[#F6F0E9] hover:scale-105 transition-all md:opacity-0 md:group-hover:opacity-100"
            title="View Full Screen"
          >
            <Maximize2 className="w-5 h-5" />
          </button>

          {(() => {
            const isMobile = project?.category ? ['iOS', 'Android'].includes(project.category) : false;
            return (
              <div className={cn(
                "overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#E5DCD0]/30 transition-all duration-500",
                isMobile ? "aspect-[4/5] sm:aspect-[3/2] lg:aspect-[21/9]" : "aspect-[16/9]"
              )} ref={emblaRef}>
                <div className="flex touch-pan-y h-full">
                  {images.map((img: string, index: number) => (
                    <div className={cn(
                      "flex-[0_0_100%] min-w-0 relative cursor-pointer",
                      isMobile ? "h-full flex items-center justify-center py-8" : "h-full"
                    )} key={index} onClick={toggleFullScreen}>
                      <div className={cn(
                        "relative w-full h-full",
                        isMobile ? "max-w-[320px] mx-auto aspect-[9/19.5] shadow-2xl rounded-[2.5rem] overflow-hidden border-[8px] border-[#2B180A]" : ""
                      )}>
                        <Image 
                          src={img} 
                          alt={`${project?.title || 'Project'} Showcase ${index + 1}`} 
                          fill 
                          className={cn(
                            isMobile ? "object-cover" : "object-contain p-4 sm:p-8"
                          )} 
                          priority={index === 0} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
          
          {/* Carousel Controls */}
          {images.length > 1 && (
            <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 sm:px-8 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button 
                onClick={(e) => { e.stopPropagation(); scrollPrev(); }}
                className="w-12 h-12 rounded-full bg-[#F6F0E9]/80 backdrop-blur-md border border-[#2B180A]/10 flex items-center justify-center pointer-events-auto text-[#2B180A] hover:bg-[#F6F0E9] hover:scale-105 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); scrollNext(); }}
                className="w-12 h-12 rounded-full bg-[#F6F0E9]/80 backdrop-blur-md border border-[#2B180A]/10 flex items-center justify-center pointer-events-auto text-[#2B180A] hover:bg-[#F6F0E9] hover:scale-105 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </motion.div>

        {/* Content Details */}
        <div className="max-w-4xl mx-auto space-y-16 lg:space-y-24">
          
          {/* The Challenge */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUpVariants}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12"
          >
            <div className="md:col-span-4">
              <h2 className="text-[#2B180A]/60 font-semibold tracking-widest text-[10px] uppercase flex items-center gap-3">
                <span className="w-4 h-[1px] bg-[#2B180A]/30"></span>
                The Challenge
              </h2>
            </div>
            <div className="md:col-span-8">
              <h3 className="text-2xl md:text-3xl font-serif leading-tight mb-4 text-[#2B180A]">
                {challengeTitle}
              </h3>
              {challengeBody && (
                <p className="text-base text-[#2B180A]/70 leading-relaxed font-light">
                  {challengeBody}
                </p>
              )}
            </div>
          </motion.div>

          {/* Our Strategy */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUpVariants}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12"
          >
            <div className="md:col-span-4">
              <h2 className="text-[#2B180A]/60 font-semibold tracking-widest text-[10px] uppercase flex items-center gap-3">
                <span className="w-4 h-[1px] bg-[#2B180A]/30"></span>
                The Solution
              </h2>
            </div>
            <div className="md:col-span-8">
              <h3 className="text-2xl md:text-3xl font-serif leading-tight mb-4 text-[#2B180A]">
                {strategyTitle}
              </h3>
              {strategyBody && (
                <p className="text-base text-[#2B180A]/70 leading-relaxed font-light">
                  {strategyBody}
                </p>
              )}
            </div>
          </motion.div>

          {/* The Results / Metrics Grid */}
          {stats.length > 0 && (
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                visible: { transition: { staggerChildren: 0.1 } }
              }}
              className="pt-8 border-t border-[#2B180A]/10"
            >
              <div className="mb-8 flex items-center gap-3">
                 <span className="h-[1px] w-4 bg-[#2B180A]/30"></span>
                 <span className="text-[10px] font-semibold uppercase tracking-widest text-[#2B180A]/70">The Results</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
                {stats.map((stat: { value: string; label: string }, index: number) => (
                  <motion.div 
                    key={index} 
                    variants={fadeUpVariants}
                    className="flex flex-col border-l border-[#2B180A]/10 pl-5 lg:pl-8 py-1"
                  >
                    <div className="text-4xl lg:text-5xl font-serif tracking-tight text-[#2B180A] mb-2">{stat.value}</div>
                    <div className="text-[#2B180A]/60 font-medium text-xs tracking-wide">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

        </div>

        {/* CTA Section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          className="mt-24 lg:mt-32 pt-20 border-t border-[#2B180A]/10 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#2B180A]/20 text-[10px] font-semibold uppercase tracking-widest mb-6 bg-[#E5DCD0]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse" />
            Ready for yours?
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-tight mb-6 max-w-xl">
            Let&apos;s achieve similar <span className="italic text-[#2B180A]/50">results.</span>
          </h2>
          <Link 
            href="/contact" 
            className="group relative inline-flex items-center justify-center px-6 py-3 bg-[#2B180A] text-[#F6F0E9] overflow-hidden rounded-full font-medium text-sm transition-transform hover:scale-105 duration-300"
          >
            <span className="absolute inset-0 w-full h-full bg-[#3d2410] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
            <span className="relative flex items-center gap-2">
              Start your project
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </span>
          </Link>
        </motion.div>

      </div>

      {/* Full Screen Image Viewer Modal */}
      <AnimatePresence>
        {isFullScreen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            {/* Close Button */}
            <button 
              onClick={toggleFullScreen}
              className="absolute top-6 right-6 z-[110] w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Main Image Container */}
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 },
                    scale: { duration: 0.4 }
                  }}
                  className="relative w-full h-full max-w-6xl max-h-[85vh]"
                >
                  <Image 
                    src={images[activeIndex]} 
                    alt={`${project?.title || 'Project'} Full Screen ${activeIndex + 1}`} 
                    fill 
                    className="object-contain" 
                    priority 
                  />
                </motion.div>
              </AnimatePresence>

              {/* Navigation Controls in Full Screen */}
              {images.length > 1 && (
                <>
                  <button 
                    onClick={prevFullScreen}
                    className="absolute left-4 sm:left-10 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all group z-[120]"
                  >
                    <ChevronLeft className="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={nextFullScreen}
                    className="absolute right-4 sm:right-10 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all group z-[120]"
                  >
                    <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
                  </button>
                </>
              )}

              {/* Counter */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 text-white text-xs font-medium tracking-widest uppercase z-[120]">
                {activeIndex + 1} / {images.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
