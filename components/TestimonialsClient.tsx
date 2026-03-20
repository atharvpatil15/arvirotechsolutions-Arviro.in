'use client';

import React, { useRef, useMemo } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SanityTestimonial {
  _id: string;
  name: string;
  role?: string;
  company?: string;
  quote: string;
  rating?: number;
}

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  initials: string;
  color: string;
}

const colors = ["bg-[#2B180A]", "bg-[#94877C]", "bg-[#111111]"];

export default function TestimonialsClient({ testimonials }: { testimonials: SanityTestimonial[] }) {
  const container = useRef<HTMLDivElement>(null);
  const marquee1Ref = useRef<HTMLDivElement>(null);
  const marquee2Ref = useRef<HTMLDivElement>(null);

  // Format Sanity data into UI props
  const formattedTestimonials = useMemo(() => {
    return testimonials.map((t, index) => {
      // Get initials from name
      const nameParts = t.name.split(' ');
      const initials = nameParts.length > 1 
        ? `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`.toUpperCase()
        : t.name.substring(0, 2).toUpperCase();

      // Combine role and company
      const roleText = [t.role, t.company].filter(Boolean).join(', ') || 'Client';

      return {
        quote: t.quote,
        author: t.name,
        role: roleText,
        initials,
        color: colors[index % colors.length]
      };
    });
  }, [testimonials]);

  // Split into two rows if we have enough items, otherwise just use one row
  const row1Data = formattedTestimonials.slice(0, Math.ceil(formattedTestimonials.length / 2));
  const row2Data = formattedTestimonials.slice(Math.ceil(formattedTestimonials.length / 2));

  // Duplicating arrays multiple times to ensure enough width for smooth infinite scrolling
  const duplicatedRow1 = [...row1Data, ...row1Data, ...row1Data, ...row1Data, ...row1Data, ...row1Data];
  const duplicatedRow2 = row2Data.length > 0 ? [...row2Data, ...row2Data, ...row2Data, ...row2Data, ...row2Data, ...row2Data] : [];

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.testi-header-element',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
        }
      }
    );

    let tl1: gsap.core.Tween;
    let tl2: gsap.core.Tween;

    // Continuous Marquee Animation for Row 1 (Left to Right)
    if (marquee1Ref.current) {
      tl1 = gsap.to(marquee1Ref.current, {
        xPercent: -50,
        repeat: -1,
        duration: 40,
        ease: "none",
      });
    }
    
    // Continuous Marquee Animation for Row 2 (Right to Left)
    if (marquee2Ref.current && row2Data.length > 0) {
      tl2 = gsap.fromTo(marquee2Ref.current, 
        { xPercent: -50 },
        {
          xPercent: 0,
          repeat: -1,
          duration: 45,
          ease: "none",
        }
      );
    }

    // Performance optimization: only play marquee when in viewport
    ScrollTrigger.create({
      trigger: container.current,
      start: "top bottom",
      end: "bottom top",
      onEnter: () => { tl1?.play(); tl2?.play(); },
      onLeave: () => { tl1?.pause(); tl2?.pause(); },
      onEnterBack: () => { tl1?.play(); tl2?.play(); },
      onLeaveBack: () => { tl1?.pause(); tl2?.pause(); },
    });
  }, { scope: container, dependencies: [formattedTestimonials] });

  const TestimonialCard = ({ quote, author, role, initials, color }: TestimonialCardProps) => (
    <div className="w-[320px] md:w-[400px] flex-shrink-0 bg-white/60 backdrop-blur-sm border border-[#EBE2D7] p-8 rounded-[32px] shadow-sm flex flex-col gap-6 transition-transform hover:scale-[1.02] duration-300">
      <p className="text-[#2B180A] text-[16px] md:text-[18px] leading-[1.6] font-medium whitespace-normal">
        &quot;{quote}&quot;
      </p>
      <div className="mt-auto flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-medium text-lg ${color}`}>
          {initials}
        </div>
        <div className="flex flex-col">
          <span className="text-[#2B180A] font-semibold text-sm">{author}</span>
          <span className="text-[#94877C] text-sm">{role}</span>
        </div>
      </div>
    </div>
  );

  return (
    <section ref={container} className="w-full py-20 md:py-32 bg-[#F6F0E9] flex flex-col items-center relative z-20 overflow-hidden">
      <div className="w-full flex flex-col items-center">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[700px] px-4 mb-16 md:mb-20">
          <span className="testi-header-element bg-[#EBE2D7] text-[#2B180A] text-sm px-4 py-1.5 rounded-lg font-medium mb-6">
            Testimonials
          </span>
          <h2 className="testi-header-element text-4xl md:text-5xl lg:text-[56px] font-serif text-[#2B180A] tracking-[-0.04em] leading-[1.1] mb-6">
            Loved by <span className="text-[#94877C] italic">visionaries</span> globally.
          </h2>
          <p className="testi-header-element text-[16px] md:text-[18px] text-[#94877C] leading-[1.6] max-w-[500px]">
            Hear from the founders and leaders we&apos;ve partnered with to build impactful digital solutions.
          </p>
        </div>

        {/* Marquee Rows Container */}
        <div className="w-full flex flex-col gap-6 md:gap-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          
          {/* Row 1 */}
          <div 
            className="flex whitespace-nowrap w-max"
            onMouseEnter={() => gsap.getTweensOf(marquee1Ref.current).forEach(t => t.pause())}
            onMouseLeave={() => gsap.getTweensOf(marquee1Ref.current).forEach(t => t.play())}
          >
            <div ref={marquee1Ref} className="flex gap-6 md:gap-8 px-3 md:px-4 w-max will-change-transform">
              {duplicatedRow1.map((t, i) => (
                <TestimonialCard key={`row1-${i}`} {...t} />
              ))}
            </div>
          </div>

          {/* Row 2 - Only render if we have data for it */}
          {duplicatedRow2.length > 0 && (
            <div 
              className="flex whitespace-nowrap w-max"
              onMouseEnter={() => gsap.getTweensOf(marquee2Ref.current).forEach(t => t.pause())}
              onMouseLeave={() => gsap.getTweensOf(marquee2Ref.current).forEach(t => t.play())}
            >
              <div ref={marquee2Ref} className="flex gap-6 md:gap-8 px-3 md:px-4 w-max will-change-transform">
                {duplicatedRow2.map((t, i) => (
                  <TestimonialCard key={`row2-${i}`} {...t} />
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
