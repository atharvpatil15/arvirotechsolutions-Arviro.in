'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function PrivacyPolicy() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.animate-item', 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
    );
  }, { scope: container });

  return (
    <main ref={container} className="min-h-screen bg-[#F6F0E9] pt-40 pb-32 px-4 flex flex-col items-center">
      <div className="max-w-[800px] w-full">
        <div className="mb-12 animate-item">
          <h1 className="text-4xl md:text-6xl font-serif text-[#2B180A] tracking-[-0.03em] mb-4">Privacy Policy</h1>
          <p className="text-[#94877C] text-[16px] md:text-[18px]">Last updated: March 10, 2026</p>
        </div>
        
        <div className="flex flex-col gap-8 text-[#2B180A] leading-[1.7] text-[16px] md:text-[18px] animate-item">
          <section>
            <h2 className="text-2xl font-serif mb-4">1. Introduction</h2>
            <p>Welcome to Arviro. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website, use our digital products, or engage with our web, mobile, machine learning, and desktop engineering services, and tell you about your privacy rights and how the law protects you.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">2. The data we collect about you</h2>
            <p className="mb-4">Personal data, or personal information, means any information about an individual from which that person can be identified. We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
            <ul className="list-disc pl-6 space-y-2 text-[#7A6C60]">
              <li><strong className="text-[#2B180A]">Identity Data</strong> includes first name, last name, username or similar identifier.</li>
              <li><strong className="text-[#2B180A]">Contact Data</strong> includes email address and telephone numbers.</li>
              <li><strong className="text-[#2B180A]">Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
              <li><strong className="text-[#2B180A]">Usage Data</strong> includes information about how you use our website, custom applications, software products, and services.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">3. How we use your personal data</h2>
            <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-[#7A6C60]">
              <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
              <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
              <li>Where we need to comply with a legal or regulatory obligation.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">4. Data security</h2>
            <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">5. Contact us</h2>
            <p>If you have any questions about this privacy policy or our privacy practices, please contact us at:</p>
            <p className="mt-4 font-medium text-[#2B180A] underline underline-offset-4 cursor-pointer hover:text-black transition-colors">arviro.techsolutions@gmail.com</p>
          </section>
        </div>
      </div>
    </main>
  );
}
