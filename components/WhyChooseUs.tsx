'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const badTags = ["Sell what's trendy", "Unclear timelines", "Hidden costs", "Over-engineered", "Sell what's trendy", "Unclear timelines", "Hidden costs", "Over-engineered"];
const goodTags = ["Build what matters", "Done with you", "Transparent process", "Real results", "Build what matters", "Done with you", "Transparent process", "Real results"];

export default function WhyChooseUs() {
  const container = useRef<HTMLDivElement>(null);
  const badMarqueeRef = useRef<HTMLDivElement>(null);
  const goodMarqueeRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.why-header-element',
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

    // Cards Animation
    gsap.fromTo('.why-card',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-cards-container",
          start: "top 85%",
        }
      }
    );

    // Continuous Marquee Animation
    let tlBad: gsap.core.Tween;
    let tlGood: gsap.core.Tween;

    if (badMarqueeRef.current) {
      tlBad = gsap.to(badMarqueeRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 25,
        ease: "none",
      });
    }
    
    if (goodMarqueeRef.current) {
      tlGood = gsap.to(goodMarqueeRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 25,
        ease: "none",
      });
    }

    // Performance optimization: only play marquee when in viewport
    ScrollTrigger.create({
      trigger: container.current,
      start: "top bottom",
      end: "bottom top",
      onEnter: () => { tlBad?.play(); tlGood?.play(); },
      onLeave: () => { tlBad?.pause(); tlGood?.pause(); },
      onEnterBack: () => { tlBad?.play(); tlGood?.play(); },
      onLeaveBack: () => { tlBad?.pause(); tlGood?.pause(); },
    });

  }, { scope: container });

  return (
    <section ref={container} className="w-full py-20 md:py-32 px-4 bg-[#F6F0E9] flex flex-col items-center relative z-20 overflow-hidden">
      <div className="max-w-[1200px] w-full flex flex-col items-center">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[700px] mb-16 md:mb-20">
          <span className="why-header-element bg-[#EBE2D7] text-[#2B180A] text-sm px-4 py-1.5 rounded-lg font-medium mb-6">
            Why choose us
          </span>
          <h2 className="why-header-element text-4xl md:text-5xl lg:text-[56px] font-serif text-[#2B180A] tracking-[-0.04em] leading-[1.1] mb-6">
            We&apos;re not your <span className="text-[#94877C] italic">typical</span> digital agency.
          </h2>
          <p className="why-header-element text-[16px] md:text-[18px] text-[#94877C] leading-[1.6] max-w-[500px]">
            We combine stunning design with robust engineering to deliver end-to-end solutions across all platforms.
          </p>
        </div>

        {/* Cards Container */}
        <div className="why-cards-container w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          
          {/* Card 1: Other agencies */}
          <div className="why-card group relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/3] rounded-[32px] overflow-hidden bg-[#111111] shadow-xl flex flex-col">
            {/* Background Image */}
            <img src="/Images/landing/2.png" alt="Other agencies background" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 pointer-events-none" />
            <div className="absolute inset-0 bg-black/30 pointer-events-none" />
            
            {/* Top Marquee */}
            <div className="absolute top-8 left-0 w-full overflow-hidden flex whitespace-nowrap [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] z-10">
              <div ref={badMarqueeRef} className="flex gap-3 px-3 w-max">
                {badTags.map((tag, i) => (
                  <span key={i} className="bg-white/10 backdrop-blur-md text-white/90 text-[13px] md:text-sm px-4 py-2 rounded-full font-medium tracking-tight border border-white/5">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Center Text */}
            <div className="flex-1 flex items-center justify-center relative z-10 pointer-events-none">
              <h3 className="text-4xl md:text-5xl lg:text-6xl text-white font-serif tracking-tight drop-shadow-lg">
                Other agencies
              </h3>
            </div>

            {/* Bottom Text */}
            <div className="absolute bottom-10 left-8 right-8 text-center z-10">
              <p className="text-white/90 text-[15px] md:text-[16px] leading-[1.5] max-w-[360px] mx-auto font-medium drop-shadow-md">
                Other agencies deliver fragmented solutions, miss deadlines, and leave you with unscalable, poorly designed products.
              </p>
            </div>
          </div>

          {/* Card 2: Arviro */}
          <div className="why-card group relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/3] rounded-[32px] overflow-hidden bg-[#111111] shadow-xl flex flex-col">
            {/* Background Image */}
            <img src="/Images/landing/3.png" alt="Arviro background" className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 pointer-events-none" />
            <div className="absolute inset-0 bg-black/20 pointer-events-none" />
            
            {/* Top Marquee */}
            <div className="absolute top-8 left-0 w-full overflow-hidden flex whitespace-nowrap [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] z-10">
              <div ref={goodMarqueeRef} className="flex gap-3 px-3 w-max">
                {goodTags.map((tag, i) => (
                  <span key={i} className="bg-white/20 backdrop-blur-md text-white text-[13px] md:text-sm px-4 py-2 rounded-full font-medium tracking-tight border border-white/10 shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Center Text */}
            <div className="flex-1 flex items-center justify-center relative z-10 pointer-events-none">
              <h3 className="text-4xl md:text-5xl lg:text-6xl text-white font-serif tracking-tight drop-shadow-lg">
                Arviro
              </h3>
            </div>

            {/* Bottom Text */}
            <div className="absolute bottom-10 left-8 right-8 text-center z-10">
              <p className="text-white/90 text-[15px] md:text-[16px] leading-[1.5] max-w-[360px] mx-auto font-medium drop-shadow-md">
                At Arviro, we engineer cohesive, scalable software with breathtaking design, ensuring seamless functionality from day one.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
