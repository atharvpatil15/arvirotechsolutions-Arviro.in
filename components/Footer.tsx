'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#0A1A18] text-[#F6F0E9] rounded-t-[48px] overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto p-12 md:p-20 lg:px-24 lg:pt-32 lg:pb-16 min-h-[500px] flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 mb-20">
          
          {/* Logo and Tagline */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="text-4xl md:text-5xl font-serif tracking-tight inline-block">
              Arviro
            </Link>
            <p className="text-base md:text-lg leading-relaxed opacity-70 max-w-sm">
              We skip the buzzwords and experimental projects to build systems that actually work for your business.
            </p>
          </div>
          
          {/* Contact Column */}
          <div className="lg:col-span-4 space-y-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] opacity-40">Contact</h3>
            <div className="space-y-5">
              <a 
                href="mailto:arviro.techsolutions@gmail.com" 
                className="group flex items-center gap-4 text-base md:text-lg hover:opacity-60 transition-opacity underline-offset-4 hover:underline"
              >
                <Mail className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" />
                arviro.techsolutions@gmail.com
              </a>
              <a 
                href="tel:+919405852141" 
                className="group flex items-center gap-4 text-base md:text-lg hover:opacity-60 transition-opacity underline-offset-4 hover:underline"
              >
                <Phone className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" />
                +91 94058 52141
              </a>
              <div className="flex items-center gap-4 text-base md:text-lg opacity-70">
                <MapPin className="w-5 h-5 opacity-40" />
                Nashik, Maharashtra
              </div>
            </div>
          </div>

          {/* Socials Column */}
          <div className="lg:col-span-3 space-y-8 lg:pl-8 flex flex-col items-start lg:items-end">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] opacity-40">Socials</h3>
            <div className="flex flex-row flex-nowrap gap-6 whitespace-nowrap">
              <a href="#" className="text-sm md:text-base hover:opacity-60 transition-opacity border-b border-transparent hover:border-[#F6F0E9]/40">Twitter</a>
              <a href="https://www.linkedin.com/in/arviro-tech-solutions-90b6343b7/" target="_blank" rel="noopener noreferrer" className="text-sm md:text-base hover:opacity-60 transition-opacity border-b border-transparent hover:border-[#F6F0E9]/40">LinkedIn</a>
              <a href="https://www.instagram.com/arviro.techsolutions/?hl=en" target="_blank" rel="noopener noreferrer" className="text-sm md:text-base hover:opacity-60 transition-opacity border-b border-transparent hover:border-[#F6F0E9]/40">Instagram</a>
            </div>
          </div>
        </div>
        
        <div className="mt-auto">
          {/* Horizontal Line */}
          <div className="w-full h-[1px] bg-[#F6F0E9]/10 mb-10"></div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-sm opacity-50 font-medium">
            <p>© {new Date().getFullYear()} Arviro. All rights reserved.</p>
            <div className="flex gap-10">
              <Link href="/privacy" className="hover:text-[#F6F0E9] hover:opacity-100 transition-opacity">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-[#F6F0E9] hover:opacity-100 transition-opacity">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
