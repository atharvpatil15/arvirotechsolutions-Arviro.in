'use client';

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import FlowingMenu from './FlowingMenu';

const defaultMenuItems = [
  { link: '/about', text: 'About', image: '/Images/landing/2.png' },
  { link: '/our-work', text: 'Our Work', image: '/Images/landing/3.png' },
  { link: '/services', text: 'Services', image: '/Images/landing/4.png' },
  { link: '/contact', text: 'Contact', image: '/Images/landing/5.png' },
];

export default function Navbar() {
  const container = useRef<HTMLElement>(null);
  const menuOverlayRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [menuItems, setMenuItems] = useState(defaultMenuItems);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Logic for background threshold
      // Home page has the pinned hero (350% scroll), others are standard
      const isHome = pathname === '/';
      const scrollThreshold = isHome ? window.innerHeight * 4.5 : 50; 
      
      setHasScrolled(window.scrollY > scrollThreshold);
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger once on mount/path change to set correct state
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  useEffect(() => {
    // Check if the developer access cookie is set
    const DEV_KEY = 'f4cf4eb251d77d39b70951d5126a7accd61f88ccba5e43c2c32caccfdcfafa25';

    // Simple cookie parse to check for the key
    const hasDevAccess = document.cookie.split('; ').some((item) => item.startsWith('dev_access=') && item.split('=')[1] === DEV_KEY);

    // Also check URL to immediately update navbar without needing a hard reload
    const urlParams = new URLSearchParams(window.location.search);
    const hasDevKeyInUrl = urlParams.get('key') === DEV_KEY;

    if (hasDevAccess || hasDevKeyInUrl) {
      setMenuItems([
        ...defaultMenuItems,
        { link: '/studio', text: 'Developer', image: '/Images/landing/7.png' }
      ]);
    }
  }, []);

  const { contextSafe } = useGSAP(() => {
    // Initial load animation for nav items
    gsap.fromTo(
      ".nav-item",
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out", delay: 2.8 }
    );
    
    // Set initial state of overlay
    gsap.set(menuOverlayRef.current, { yPercent: -100, autoAlpha: 0 });
  }, { scope: container });

  const toggleMenu = contextSafe(() => {
    if (isAnimating) return;
    setIsAnimating(true);

    if (!isMenuOpen) {
      // Open Menu
      setIsMenuOpen(true);
      // eslint-disable-next-line react-hooks/immutability
      document.body.style.overflow = 'hidden';
      
      // Animate text color to light
      gsap.to(".nav-text", { color: "#F6F0E9", duration: 0.4, ease: "power2.inOut" });
      // Animate hamburger lines background color
      gsap.to(".hamburger-line", { backgroundColor: "#F6F0E9", duration: 0.4, ease: "power2.inOut" });

      // Slide overlay down
      gsap.to(menuOverlayRef.current, {
        yPercent: 0,
        autoAlpha: 1,
        duration: 0.8,
        ease: "power4.inOut",
        onComplete: () => setIsAnimating(false)
      });
      
      // Stagger links in
      gsap.fromTo(".menu-link-item", 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, delay: 0.4, ease: "power3.out" }
      );
      
      // Animate hamburger to 'X'
      gsap.to(".hamburger-line-1", { y: 5, rotate: 45, duration: 0.3, ease: "power2.inOut" });
      gsap.to(".hamburger-line-2", { y: -5, rotate: -45, duration: 0.3, ease: "power2.inOut" });

    } else {
      // Close Menu
      setIsMenuOpen(false);
      // eslint-disable-next-line react-hooks/immutability
      document.body.style.overflow = '';
      
      // Animate text color back to dark
      gsap.to(".nav-text", { color: "#2B180A", duration: 0.4, ease: "power2.inOut", delay: 0.4 });
      // Animate hamburger lines back to dark
      gsap.to(".hamburger-line", { backgroundColor: "#2B180A", duration: 0.4, ease: "power2.inOut", delay: 0.4 });

      // Slide overlay up
      gsap.to(menuOverlayRef.current, {
        yPercent: -100,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power4.inOut",
        onComplete: () => setIsAnimating(false)
      });
      
      // Animate hamburger back to lines
      gsap.to(".hamburger-line-1", { y: 0, rotate: 0, duration: 0.3, ease: "power2.inOut" });
      gsap.to(".hamburger-line-2", { y: 0, rotate: 0, duration: 0.3, ease: "power2.inOut" });
    }
  });

  return (
    <header ref={container}>
      <nav 
        id="main-navbar" 
        className={`fixed left-1/2 -translate-x-1/2 z-[100] transition-all duration-700 pointer-events-auto flex justify-center
          ${(hasScrolled && !isMenuOpen) 
            ? 'top-6 w-[calc(100%-48px)] max-w-[1200px] py-4 bg-[#F6F0E9]/30 backdrop-blur-[28px] border border-white/20 border-t-white/50 shadow-[0_12px_40px_0_rgba(43,24,10,0.12)] rounded-[32px]' 
            : 'top-0 w-full py-10 bg-transparent border-transparent'
          }`}
      >
        <div className="w-full max-w-[1200px] px-8 flex items-center justify-between relative">
          
          <Link 
            href="/" 
            className="nav-item nav-text text-[32px] font-serif tracking-tight cursor-pointer transition-colors duration-500" 
            style={{ color: isMenuOpen ? "#F6F0E9" : "#2B180A" }}
          >
            Arviro
          </Link>

          <div className="nav-item">
            <button 
              onClick={toggleMenu}
              disabled={isAnimating}
              className={`flex flex-col justify-center items-center gap-[8px] p-2 w-12 h-12 transition-opacity cursor-pointer focus:outline-none ${isAnimating ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-70'}`}
              aria-label="Toggle menu"
            >
              <span 
                className="hamburger-line hamburger-line-1 block w-8 h-[2px] rounded-full transition-colors duration-500" 
                style={{ backgroundColor: isMenuOpen ? "#F6F0E9" : "#2B180A" }}
              ></span>
              <span 
                className="hamburger-line hamburger-line-2 block w-8 h-[2px] rounded-full transition-colors duration-500" 
                style={{ backgroundColor: isMenuOpen ? "#F6F0E9" : "#2B180A" }}
              ></span>
            </button>
          </div>
          
        </div>
      </nav>

      {/* Fullscreen Overlay Menu */}
      <div 
        ref={menuOverlayRef}
        className="fixed top-0 left-0 w-full h-[100dvh] bg-[#2B180A] z-[90] flex flex-col pt-[100px] pb-8"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) {
            toggleMenu();
          }
        }}
      >
        <FlowingMenu 
          items={menuItems} 
          speed={15} 
          textColor="#F6F0E9" 
          bgColor="#2B180A" 
          marqueeBgColor="#F6F0E9" 
          marqueeTextColor="#2B180A" 
          borderColor="rgba(246, 240, 233, 0.15)"
        />
      </div>
    </header>
  );
}
