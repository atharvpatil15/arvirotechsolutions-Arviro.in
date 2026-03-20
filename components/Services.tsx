'use client';

import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import DotGrid from './DotGrid';

const servicesData = [
  {
    id: '01',
    title: 'Discover',
    description: 'We collaborate to map out your digital vision, identifying the best architectural approach for your web, mobile, or ML needs.',
    image: '/Images/landing/4.png'
  },
  {
    id: '02',
    title: 'Build',
    description: 'We engineer robust, high-performance applications, crafting immersive experiences across web, android, and desktop platforms.',
    image: '/Images/landing/5.png' 
  },
  {
    id: '03',
    title: 'Deploy',
    description: 'We seamlessly launch your solutions to market, ensuring secure infrastructure and a smooth transition to live environments.',
    image: '/Images/landing/6.png'
  },
  {
    id: '04',
    title: 'Optimize',
    description: 'We continuously monitor, refine, and scale your digital products to adapt and thrive as your business evolves.',
    image: '/Images/landing/7.png'
  }
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = servicesData[activeIndex];
  
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    // Professional, snappy transition (subtle upward reveal and slight image scale)
    gsap.fromTo(contentRef.current, 
      { opacity: 0, y: 8 }, 
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
    );
    gsap.fromTo(imageRef.current,
      { opacity: 0.3, scale: 1.03 },
      { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" }
    );
  }, [activeIndex]);

  return (
    <section className="w-full py-16 md:py-24 px-4 bg-[#F6F0E9] flex flex-col items-center relative z-20">
      <div className="max-w-[1200px] w-full flex flex-col items-center">
        
        {/* Top Header */}
        <div className="flex flex-col items-center text-center max-w-[700px] mb-12 md:mb-16">
          <span className="bg-[#EBE2D7] text-[#2B180A] text-sm px-4 py-1.5 rounded-lg font-medium mb-6">
            Services
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2B180A] tracking-[-0.04em] leading-[1.1] mb-5">
            Comprehensive <span className="text-[#94877C] italic">solutions</span> for every platform.
          </h2>
          <p className="text-[16px] md:text-[17px] text-[#94877C] leading-[1.6] max-w-[600px]">
            From initial design concepts to full-stack engineering across web, mobile, desktop, and AI—we bring your technological vision to life.
          </p>
        </div>

        {/* Content Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Navigation list */}
          <div className="md:col-span-5 flex flex-col gap-2 md:gap-4 lg:pl-4">
            {servicesData.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`group flex items-start w-full max-w-[440px] text-left px-6 md:px-8 py-5 md:py-6 rounded-[32px] transition-all duration-300 ${
                    isActive 
                      ? 'bg-[#EBE2D7] text-[#2B180A]' 
                      : 'bg-transparent text-[#94877C] hover:text-[#2B180A]'
                  }`}
                >
                  <div className={`flex items-start transition-transform duration-300 ${isActive ? 'translate-x-2' : 'group-hover:translate-x-2'}`}>
                    <span className="text-[48px] md:text-[56px] lg:text-[64px] font-serif tracking-tight leading-none">
                      {service.title}
                    </span>
                    <span className="text-[14px] md:text-[15px] font-medium ml-2 -mt-1">
                      {service.id}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Side: Visual & Description */}
          <div className="md:col-span-7 flex flex-col w-full">
            <div className="w-full max-w-[640px] mx-auto md:ml-auto md:mr-0 flex flex-col">
              {/* Image Container */}
              <div className="w-full aspect-[4/2.6] rounded-[32px] overflow-hidden mb-8 shadow-sm relative bg-[#EBE2D7]">
                <img 
                  ref={imageRef}
                  src={activeService.image} 
                  alt={activeService.title} 
                  className="w-full h-full object-cover object-center relative z-0"
                />
                <div className="absolute inset-0 z-10 pointer-events-none">
                  <DotGrid
                    dotSize={14}
                    gap={28}
                    baseColor="#ffffff"
                    activeColor="#ffffff"
                    proximity={160}
                    shockRadius={250}
                    shockStrength={5}
                    resistance={750}
                    returnDuration={1.5}
                  />
                </div>
              </div>
              
              {/* Description */}
              <div ref={contentRef} className="flex flex-col gap-3">
                <h3 className="text-[20px] md:text-[24px] font-medium text-[#2B180A] tracking-tight">
                  {activeService.title}
                </h3>
                <p className="text-[#94877C] text-[16px] md:text-[17px] leading-[1.6] max-w-[500px]">
                  {activeService.description}
                </p>
                
                <a href="/contact" className="group inline-flex items-center gap-2 text-[#2B180A] font-semibold transition-opacity mt-4">
                  {/* Arrow-turn-down-right icon to match screenshot style */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:opacity-70 transition-opacity">
                    <path d="M6 9v5a2 2 0 0 0 2 2h10" />
                    <path d="m14 12 4 4-4 4" />
                  </svg>
                  <span className="relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[1px] after:bottom-0 after:left-0 after:bg-[#2B180A] after:origin-bottom-right after:transition-transform after:duration-300 group-hover:after:scale-x-100 group-hover:after:origin-bottom-left">Let’s Get Connected</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}