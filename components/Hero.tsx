'use client';

import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Plus, Percent } from 'lucide-react';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const paragraph1 = "We build robust digital solutions across Web, Mobile, AI, and Desktop.";
const paragraph2 = "We design intuitive experiences and engineer scalable systems tailored to your unique business needs.";
const words1 = paragraph1.split(" ");
const words2 = paragraph2.split(" ");

const changingWords = [
  "digital excellence.",
  "web experiences.",
  "mobile apps.",
  "AI solutions.",
  "desktop software."
];

export default function Hero({ stats }: { stats?: { 
  yearsExperience?: string; 
  projectsDelivered?: string; 
  globalClients?: string; 
  clientRetention?: string;
  teamMembers?: string;
  awardsWon?: string;
} }) {
  const container = useRef<HTMLDivElement>(null);
  const visualizerRef = useRef<HTMLDivElement>(null);
  const btn1Ref = useRef<HTMLAnchorElement>(null);
  const changingTextRef = useRef<HTMLSpanElement>(null);
  const [wordIndex, setWordIndex] = useState(0);

  // Fallback stats if not provided
  const ensureSuffix = (val: string | undefined, defaultVal: string, suffix: string) => {
    if (!val) return defaultVal;
    const str = String(val);
    if (str.includes('+') || str.includes('%')) return str;
    return str + suffix;
  };

  const displayStats = [
    { value: ensureSuffix(stats?.yearsExperience || stats?.teamMembers, "10+", "+"), label: "Years Experience" },
    { value: ensureSuffix(stats?.projectsDelivered, "2+", "+"), label: "Projects Delivered" },
    { value: ensureSuffix(stats?.globalClients || stats?.awardsWon, "92+", "+"), label: "Global Clients" },
    { value: ensureSuffix(stats?.clientRetention, "99%", "%"), label: "Client Retention" },
  ];

  const { contextSafe } = useGSAP(() => {
    // Initial page load animations
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 }, delay: 0.2 });
    
    tl.fromTo(".hero-subtitle", { y: 20, opacity: 0 }, { y: 0, opacity: 1 })
      .fromTo(".hero-btn", { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, "-=0.8")
      .fromTo(visualizerRef.current, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 1.2 }, "-=0.6");

    // Pure GSAP Pinning - Bulletproof scroll sequence
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "+=350%", // Total scroll distance for the animation
        scrub: 1,
        pin: true,     // Let GSAP handle the pinning instead of CSS sticky
        anticipatePin: 1
      }
    });

    // 1. Content up and image resize
    scrollTl.to(".hero-content", {
      opacity: 0,
      y: -100,
      scale: 0.95,
      duration: 2,
      ease: "power2.inOut"
    }, 0)
    .to(".nav-text", {
      color: "#F6F0E9",
      duration: 1,
      ease: "power1.inOut"
    }, 0)
    .to(".hamburger-line", {
      backgroundColor: "#F6F0E9",
      duration: 1,
      ease: "power1.inOut"
    }, 0)
    .to(visualizerRef.current, {
      width: "100%",
      height: "100vh",
      maxWidth: "100%",
      borderRadius: "0px",
      duration: 3, 
      ease: "power2.inOut"
    }, 0)
    .to(".hero-visualizer-img", {
      scale: 1,
      duration: 3,
      ease: "power2.inOut"
    }, 0)
    
    // 2. Overlay fade in
    .to(".hero-overlay-content", {
      opacity: 1,
      duration: 0.5,
      ease: "none"
    }, 2.5)
    
    // 3. Intro Title & Greeting
    .to(".intro-title", {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out"
    }, 2.8)
    
    // 4. Staggered Word Reveal
    .to(".reveal-word", {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.05,
      ease: "power2.out"
    }, 3.5)
    
    // 5. Stats Reveal
    .to(".intro-stats", {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out"
    }, 5)
    
    // Add empty space at the end of the timeline so the stats hold on screen briefly before unpinning
    .to({}, { duration: 1 });

  }, { scope: container });

  const renderValueWithIcon = (value: string) => {
    const num = value.replace(/[+%]/g, '');
    const hasPlus = value.includes('+');
    const hasPercent = value.includes('%');
    
    return (
      <div className="flex items-center">
        <span>{num}</span>
        <span className="flex flex-col ml-1">
          {hasPlus && <Plus className="w-4 h-4 md:w-6 md:h-6 lg:w-7 lg:h-7 opacity-70 stroke-[3px]" />}
          {hasPercent && <Percent className="w-4 h-4 md:w-6 md:h-6 lg:w-7 lg:h-7 opacity-70 stroke-[3px]" />}
        </span>
      </div>
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      gsap.to(changingTextRef.current, {
        y: -25,
        opacity: 0,
        filter: "blur(8px)",
        duration: 0.5,
        ease: "power2.in",
        onComplete: () => {
          setWordIndex((prev) => (prev + 1) % changingWords.length);
          gsap.fromTo(changingTextRef.current, 
            { y: 25, opacity: 0, filter: "blur(8px)" },
            { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, ease: "power3.out" }
          );
        }
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseEnter = contextSafe((target: HTMLElement | null) => {
    if (target) gsap.to(target, { scale: 1.05, duration: 0.3, ease: "power2.out" });
  });

  const handleMouseLeave = contextSafe((target: HTMLElement | null) => {
    if (target) gsap.to(target, { scale: 1, duration: 0.3, ease: "power2.out" });
  });



  return (
    <section ref={container} className="w-full h-screen bg-[#F6F0E9] overflow-hidden relative z-10">
      <div className="w-full h-full relative">
        
        {/* Content Section */}
        <div className="hero-content absolute top-[15%] md:top-[20%] left-1/2 -translate-x-1/2 w-full flex flex-col items-center text-center px-4 z-10 pointer-events-auto">

          {/* Heading */}
          <div className="hero-title-container flex flex-col md:flex-row items-center justify-center gap-x-3 mb-6 text-5xl md:text-[72px] font-serif tracking-[-0.05em] font-medium text-[#2B180A] leading-[1.1]">
            <span>Crafting</span>
            <span 
              ref={changingTextRef}
              className="text-[#94877C] inline-block min-w-[300px] md:min-w-[480px] text-center md:text-left"
            >
              {changingWords[wordIndex]}
            </span>
          </div>

          {/* Subheading */}
          <p className="hero-subtitle text-[18px] md:text-[21px] text-[#94877C] max-w-[700px] leading-[1.5] tracking-[-0.015em] mb-10 font-normal">
            We build high-quality software and beautiful digital products that help your business grow.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a 
              ref={btn1Ref}
              href="/contact" 
              onMouseEnter={() => handleMouseEnter(btn1Ref.current)}
              onMouseLeave={() => handleMouseLeave(btn1Ref.current)}
              className="hero-btn inline-block px-8 py-3.5 bg-[#2B180A] text-[#F6F0E9] font-semibold rounded-[14px] hover:bg-black transition-colors shadow-sm text-[15px]"
            >
              Let’s Get Connected
            </a>
          </div>
        </div>

        {/* Visualizer Area - Hard pinned to the bottom 35% of the viewport */}
        <div 
          ref={visualizerRef} 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] max-w-[1008px] h-[35vh] rounded-t-[32px] overflow-hidden shadow-2xl z-0 bg-black origin-bottom pointer-events-auto"
        >
          <img 
            src="/Images/landing/1.png" 
            alt="Visualizer Dashboard" 
            className="hero-visualizer-img w-full h-full object-cover object-top scale-[1.15]"
          />
          {/* Subdued shadow overlay on top */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A18]/95 via-[#0A1A18]/80 to-[#0A1A18]/95 pointer-events-none" />
          
          {/* Overlay Content that appears over the expanded image */}
          <div className="hero-overlay-content absolute inset-0 flex flex-col items-center justify-center pointer-events-auto px-4 py-12 opacity-0">
            <div className="w-full max-w-[1000px] flex flex-col items-center text-center z-10 mt-12 md:mt-0">
               
               <div className="intro-title opacity-0 translate-y-8 bg-[#F6F0E9] text-[#2B180A] text-sm px-5 py-2 rounded-full inline-block mb-8 font-medium tracking-wider uppercase shadow-sm">
                 Who we are
               </div>
               
               <h2 className="intro-title opacity-0 translate-y-8 text-4xl md:text-5xl lg:text-[64px] font-serif text-white tracking-[-0.03em] mb-10">
                 Hi, we&apos;re Arviro.
               </h2>
               
               {/* Word-by-word reveal text layout fixed to inline to prevent vertical stacking */}
               <p className="text-2xl md:text-4xl lg:text-[44px] font-serif tracking-[-0.02em] leading-[1.4] mb-16 max-w-[900px] text-center">
                 {words1.map((word, i) => (
                   <span key={`p1-${i}`} className="reveal-word text-white/90 opacity-0 translate-y-6 inline-block mr-[8px] md:mr-[12px] mb-2">
                     {word}
                   </span>
                 ))}
                 {words2.map((word, i) => (
                   <span key={`p2-${i}`} className="reveal-word text-white opacity-0 translate-y-6 inline-block mr-[8px] md:mr-[12px] mb-2">
                     {word}
                   </span>
                 ))}
               </p>

               {/* Extra stats to add more to the section */}
               <div className="flex flex-row flex-wrap justify-center items-center gap-8 md:gap-16 lg:gap-20 w-full px-4">
                 {displayStats.map((stat, index) => (
                   <div key={index} className="intro-stats opacity-0 translate-y-8 flex flex-col items-center min-w-[120px]">
                      <div className="text-3xl md:text-5xl lg:text-6xl font-serif text-white">
                        {renderValueWithIcon(stat.value)}
                      </div>
                      <span className="text-[10px] md:text-[12px] text-white/60 uppercase tracking-widest mt-3 font-medium text-center">{stat.label}</span>
                   </div>
                 ))}
               </div>

            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}