'use client';

import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { usePathname } from 'next/navigation';

export default function Loader() {
  const container = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);

  const word = React.useMemo(() => {
    if (!pathname) return "Arviro";
    if (pathname.startsWith('/our-work')) return "Work";
    if (pathname.startsWith('/services')) return "Services";
    if (pathname.startsWith('/privacy')) return "Privacy";
    if (pathname.startsWith('/terms')) return "Terms";
    if (pathname.startsWith('/contact')) return "Contact";
    return "Arviro";
  }, [pathname]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsVisible(true);
  }, [pathname]);

  useEffect(() => {
    if (!isVisible) return;

    // Reset container display
    if (container.current) {
      container.current.style.display = 'flex';
    }

    // Disable scroll during animation
    document.body.style.overflow = 'hidden';

    const tl = gsap.timeline({
      onComplete: () => {
        // Re-enable scroll and hide container
        document.body.style.overflow = '';
        if (container.current) {
          container.current.style.display = 'none';
        }
        setIsVisible(false);
      }
    });

    // Staggered appearance of each character
    tl.fromTo(".loader-char", 
      { yPercent: 100, opacity: 0 }, 
      { 
        yPercent: 0, 
        opacity: 1, 
        duration: 1.2, 
        ease: "power4.out", 
        stagger: 0.08,
        delay: 0.2 
      }
    )
    // Slide the whole overlay container up (revealing the site without hiding the text first)
    .to(container.current, 
      { 
        yPercent: -100, 
        duration: 1.2, 
        ease: "power4.inOut",
        delay: 0.6 
      }
    );

    return () => {
      tl.kill();
    };
  }, [word, isVisible]);

  const letters = word.split('');

  if (!isVisible) return null;

  return (
    <div ref={container} className="fixed inset-0 z-[100] bg-[#2B180A] flex items-center justify-center w-full h-[100dvh]">
      <div className="overflow-hidden flex">
        {letters.map((char, index) => (
          <h1 
            key={`${word}-${index}`} 
            className="loader-char text-6xl md:text-[90px] font-serif text-[#F6F0E9] tracking-tight inline-block leading-tight"
          >
            {char === ' ' ? '\u00A0' : char}
          </h1>
        ))}
      </div>
    </div>
  );
}