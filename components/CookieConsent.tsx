'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Show after a short delay for better UX
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:max-w-[400px] z-[200]"
        >
          <div className="bg-[#0A1A18] border border-[#F6F0E9]/10 p-6 md:p-8 rounded-[24px] shadow-2xl flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-[#F6F0E9] font-serif text-[20px] md:text-[22px] tracking-tight font-medium">
                Cookie Settings
              </h3>
              <p className="text-[#F6F0E9] text-[14px] md:text-[15px] leading-relaxed font-medium">
                We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking &quot;Accept All&quot;, you consent to our use of cookies.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAccept}
                className="flex-1 bg-[#F6F0E9] text-[#0A1A18] px-6 py-3 rounded-full text-[14px] font-semibold hover:bg-white transition-colors duration-300 cursor-pointer"
              >
                Accept All
              </button>
              <button
                onClick={handleDecline}
                className="flex-1 border border-[#F6F0E9]/20 text-[#F6F0E9] px-6 py-3 rounded-full text-[14px] font-semibold hover:bg-[#F6F0E9]/10 transition-colors duration-300 cursor-pointer"
              >
                Reject All
              </button>
            </div>

            <div className="text-center">
              <Link 
                href="/privacy" 
                className="text-[#F6F0E9] text-[12px] font-medium hover:underline transition-colors underline-offset-4"
              >
                Read our Privacy Policy
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
