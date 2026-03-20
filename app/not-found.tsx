'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function NotFound() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.error-anim',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2
      }
    );
  }, { scope: container });

  return (
    <main ref={container} className="min-h-screen bg-[#F6F0E9] flex flex-col items-center justify-center px-4 text-center font-sans z-10 relative">
      <div className="max-w-[600px] flex flex-col items-center">
        <span className="error-anim bg-[#EBE2D7] text-[#2B180A] text-sm px-4 py-1.5 rounded-lg font-medium mb-8">
          Error 404
        </span>
        <h1 className="error-anim text-8xl md:text-[140px] font-serif text-[#2B180A] tracking-[-0.04em] leading-none mb-6">
          <span className="text-[#94877C] italic">Oops!</span>
        </h1>
        <h2 className="error-anim text-3xl md:text-4xl font-serif text-[#2B180A] mb-6">
          This page could not be found.
        </h2>
        <p className="error-anim text-[#94877C] text-[16px] md:text-[18px] leading-[1.6] mb-10 max-w-[450px]">
          We searched everywhere, but the route you requested doesn&apos;t exist on our servers. It might have been moved or deleted.
        </p>
        <div className="error-anim">
          <Link href="/" className="inline-flex items-center justify-center px-8 py-4 bg-[#2B180A] text-[#F6F0E9] rounded-full font-medium text-[16px] hover:bg-[#1a0e06] transition-colors group">
            Return to Home
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </Link>
        </div>
      </div>
    </main>
  );
}
