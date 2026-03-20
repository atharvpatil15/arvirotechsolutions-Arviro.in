'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const servicesList = [
  {
    title: "Web Development",
    description: "We build highly scalable, fast, and secure web applications using modern frameworks like React, Next.js, and Node.js. Tailored perfectly to your business needs.",
    image: "/Images/landing/4.png",
    tags: ["Frontend", "Backend", "Full-Stack"]
  },
  {
    title: "Mobile App Development",
    description: "Native and cross-platform mobile experiences that feel seamless. We engineer robust apps for iOS and Android that users love.",
    image: "/Images/landing/5.png",
    tags: ["iOS", "Android", "React Native", "Flutter"]
  },
  {
    title: "UI/UX & Product Design",
    description: "Breathtaking aesthetics paired with intuitive user experiences. We design interfaces that are not only beautiful but also highly functional.",
    image: "/Images/landing/6.png",
    tags: ["Wireframing", "Prototyping", "Design Systems"]
  },
  {
    title: "AI & Machine Learning",
    description: "Integrate powerful intelligence into your products. From NLP to predictive analytics, we bring tomorrow's technology into your software today.",
    image: "/Images/landing/7.png",
    tags: ["LLMs", "Computer Vision", "Data Engineering"]
  }
];

const deliverables = [
  {
    title: "Scalable Architecture",
    description: "Every product is built with the future in mind. You get clean, modular, and maintainable code that grows effortlessly alongside your business."
  },
  {
    title: "Transparent Process",
    description: "No hidden costs or timeline ambiguity. You get full visibility into our agile sprints, with regular updates and clear communication at every step."
  },
  {
    title: "Dedicated Support",
    description: "Our relationship doesn&apos;t end at deployment. We provide ongoing maintenance, performance monitoring, and rapid bug fixes to ensure 100% uptime."
  },
  {
    title: "Full Intellectual Property",
    description: "You own what we build. Upon project completion, all source code, design files, and documentation are entirely transferred to your ownership."
  }
];

export default function ServicesPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Hero Text Animation
    gsap.fromTo('.hero-anim',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        delay: 0.2
      }
    );

    // Services Cards Animation
    gsap.fromTo('.service-card',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 80%",
        }
      }
    );

    // Deliverables Cards Animation
    gsap.fromTo('.deliverable-card',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".deliverables-grid",
          start: "top 85%",
        }
      }
    );
  }, { scope: container });

  return (
    <main ref={container} className="min-h-screen bg-[#F6F0E9] pt-32 pb-24 px-4 sm:px-8 font-sans text-[#2B180A]">
      <div className="max-w-[1200px] mx-auto w-full flex flex-col items-center">
        
        {/* Hero Section */}
        <section className="w-full flex flex-col items-center text-center mt-12 mb-24 md:mb-32">
          <span className="hero-anim bg-[#EBE2D7] text-[#2B180A] text-sm px-4 py-1.5 rounded-lg font-medium mb-6">
            Our Expertise
          </span>
          <h1 className="hero-anim text-5xl md:text-6xl lg:text-[72px] font-serif tracking-[-0.04em] leading-[1.1] mb-6 max-w-[800px]">
            Comprehensive <span className="text-[#94877C] italic">engineering</span> for modern businesses.
          </h1>
          <p className="hero-anim text-[18px] md:text-[20px] text-[#94877C] leading-[1.6] max-w-[600px]">
            We provide end-to-end technological solutions—from breathtaking UI/UX to robust backend architecture.
          </p>
        </section>

        {/* Services Provided Section */}
        <section className="w-full flex flex-col mb-32 md:mb-40">
          <div className="flex flex-col mb-12">
            <h2 className="text-3xl md:text-4xl font-serif tracking-[-0.03em] mb-4">
              What we build
            </h2>
            <p className="text-[#94877C] text-[16px] md:text-[18px] max-w-[500px]">
              Our specialized services are designed to transform your vision into a digital reality.
            </p>
          </div>
          
          <div className="services-grid grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {servicesList.map((service, index) => (
              <div key={index} className="service-card group flex flex-col bg-[#EBE2D7] rounded-[32px] overflow-hidden">
                <div className="w-full aspect-[16/10] overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                </div>
                <div className="p-8 md:p-10 flex flex-col flex-1">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.tags.map((tag, i) => (
                      <span key={i} className="text-[12px] md:text-[13px] font-medium px-3 py-1 bg-white/50 rounded-full border border-black/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif tracking-tight mb-4">
                    {service.title}
                  </h3>
                  <p className="text-[#94877C] text-[15px] md:text-[16px] leading-[1.6]">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What You Get Section */}
        <section className="w-full flex flex-col bg-[#111111] text-white rounded-[40px] px-8 py-16 md:px-16 md:py-24 mb-24 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#94877C]/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#EBE2D7]/10 blur-[80px] rounded-full pointer-events-none" />

          <div className="flex flex-col mb-16 relative z-10">
            <span className="text-[#EBE2D7] text-sm uppercase tracking-wider font-semibold mb-4 opacity-80">
              The Arviro Guarantee
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-[56px] font-serif tracking-[-0.03em] max-w-[700px] leading-[1.1]">
              What you get when you partner with us.
            </h2>
          </div>

          <div className="deliverables-grid grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 md:gap-y-16 relative z-10">
            {deliverables.map((item, index) => (
              <div key={index} className="deliverable-card flex flex-col gap-4 border-l border-white/20 pl-6 md:pl-8 py-2 hover:border-white/60 transition-colors duration-300">
                <div className="text-[#EBE2D7]/50 text-xl font-serif italic mb-2">0{index + 1}</div>
                <h3 className="text-2xl font-medium tracking-tight">
                  {item.title}
                </h3>
                <p className="text-white/70 leading-[1.6] text-[16px] max-w-[400px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full flex flex-col items-center text-center pb-20">
          <h2 className="text-3xl md:text-4xl font-serif tracking-[-0.03em] mb-6">
            Ready to build something extraordinary?
          </h2>
          <p className="text-[#94877C] text-[16px] md:text-[18px] max-w-[500px] mb-8">
            Let&apos;s discuss your project and how we can engineer the perfect solution for your business.
          </p>
          <Link href="/contact" className="bg-[#2B180A] text-[#F6F0E9] px-8 py-4 rounded-full font-medium text-[16px] hover:bg-[#1a0e06] transition-colors">
            Start a project
          </Link>
        </section>

      </div>
    </main>
  );
}
