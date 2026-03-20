'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function TermsOfService() {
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
          <h1 className="text-4xl md:text-6xl font-serif text-[#2B180A] tracking-[-0.03em] mb-4">Terms of Service</h1>
          <p className="text-[#94877C] text-[16px] md:text-[18px]">Last updated: March 10, 2026</p>
        </div>
        
        <div className="flex flex-col gap-8 text-[#2B180A] leading-[1.7] text-[16px] md:text-[18px] animate-item">
          <section>
            <h2 className="text-2xl font-serif mb-4">1. Agreement to Terms</h2>
            <p>By accessing or using Arviro&apos;s website, digital products, custom software, and engineering services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing our site and services.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">2. Services and Deliverables</h2>
            <p className="mb-4">Arviro provides digital engineering services including web development, mobile applications, machine learning integration, and desktop software. Upon engagement, specific terms regarding intellectual property transfer, licensing, and usage rights for custom-developed software will be detailed in a separate Master Services Agreement (MSA) or Statement of Work (SOW). For general website and informational materials, you may not:</p>
            <ul className="list-disc pl-6 space-y-2 text-[#7A6C60]">
              <li>modify or copy the materials without express permission;</li>
              <li>use the materials for any commercial purpose, or for any public display without authorization;</li>
              <li>attempt to decompile or reverse engineer any software provided directly on Arviro&apos;s public website;</li>
              <li>remove any copyright or other proprietary notations from our materials; or</li>
              <li>transfer the materials to another person or &quot;mirror&quot; the materials on any other server.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">3. Disclaimer</h2>
            <p>The materials on Arviro&apos;s public website are provided on an &apos;as is&apos; basis. While we guarantee the quality of our custom engineering deliverables per specific client contracts, Arviro makes no general warranties, expressed or implied, regarding public informational content and hereby disclaims all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">4. Limitations</h2>
            <p>In no event shall Arviro or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Arviro&apos;s website, even if Arviro or an Arviro authorized representative has been notified orally or in writing of the possibility of such damage.</p>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">5. Governing Law</h2>
            <p>These terms and conditions are governed by and construed in accordance with the laws of your jurisdiction and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
