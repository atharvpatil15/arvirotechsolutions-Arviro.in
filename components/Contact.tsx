'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>
);

const RadioPill = ({ name, value, selected, onChange, label }: { name: string, value: string, selected: string, onChange: (val: string) => void, label: string }) => {
  const isSelected = selected === value;
  return (
    <label className="flex items-center gap-2.5 bg-[#EAE0D5] hover:bg-[#dfd3c8] cursor-pointer rounded-[14px] px-4 py-2.5 transition-colors">
      <input 
        type="radio" 
        name={name} 
        value={value} 
        checked={isSelected} 
        onChange={() => onChange(value)} 
        className="hidden" 
      />
      <div className={`w-[16px] h-[16px] rounded-full flex items-center justify-center bg-white ${!isSelected && 'opacity-60'}`}>
        {isSelected && <div className="w-[8px] h-[8px] bg-[#2B180A] rounded-full" />}
      </div>
      <span className="text-[13px] md:text-[14px] text-[#2B180A] font-medium whitespace-nowrap">{label}</span>
    </label>
  );
};

export default function Contact({ stats }: { stats?: { projectsDelivered?: string } }) {
  const container = useRef<HTMLDivElement>(null);
  const [service, setService] = useState('Web Development');
  const [challenge, setChallenge] = useState('Need a scalable solution');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, service, challenge, message }),
      });
      if (res.ok) {
        setSuccess(true);
        setName('');
        setEmail('');
        setMessage('');
        // No auto-reset to form, let success stay
      }
    } catch (err) {
      console.error(err);
    }
    setIsSubmitting(false);
  };

  useGSAP(() => {
    gsap.fromTo('.contact-card',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
        }
      }
    );
  }, { scope: container });

  return (
    <section id="contact" ref={container} suppressHydrationWarning className="w-full py-20 md:py-32 px-4 bg-[#F6F0E9] flex flex-col items-center relative z-20">
      <div suppressHydrationWarning className="max-w-[1100px] w-full flex flex-col md:flex-row gap-6 md:gap-8">

        {/* Left Card */}
        <div className="contact-card w-full md:w-[45%] relative rounded-[32px] overflow-hidden flex flex-col justify-between p-10 lg:p-14 bg-[#0A1A18] min-h-[600px] md:min-h-[700px]">

          {/* Base Theme Color */}          <div className="absolute inset-0 z-0 bg-[#0A1A18]" />

          {/* Video Background - Visible but styled */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover opacity-80"
            >
              <source src="/Vedio/20286342-hd_720_1280_60fps.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Theme Color Overlay to blend video with UI */}
          <div className="absolute inset-0 z-10 mix-blend-multiply opacity-50 bg-[#0A1A18] pointer-events-none" />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0A1A18] via-[#0A1A18]/30 to-transparent pointer-events-none" />

          {/* Heavy Noise Overlay (Spray effect) applied over everything including text */}
          <div className="absolute inset-0 z-20 opacity-[0.35] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC44IiBudW1PY3RhdmVzPSIzIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIi8+PC9zdmc+')] pointer-events-none" />

          {/* Top Content */}
          <div className="relative z-10 flex flex-col items-center text-center pt-4">
             <div className="flex gap-1 text-white mb-3 drop-shadow-md">
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
             </div>
             <p className="text-white/90 text-[13px] md:text-sm font-medium tracking-wide drop-shadow-md">Helped over {stats?.projectsDelivered || "100+"} businesses</p>
             <a href="tel:+919405852141" className="mt-4 flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium drop-shadow-md">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                +91 94058 52141
             </a>
          </div>

          {/* Center Content */}
          <div className="relative z-10 flex flex-col items-center text-center mt-auto mb-auto">
             <h2 className="text-[36px] md:text-5xl lg:text-[56px] font-serif text-white tracking-[-0.03em] leading-[1.05] mb-6 drop-shadow-lg">
               Bring your digital<br/>vision to life.
             </h2>
             <p className="text-white/90 text-[15px] md:text-[17px] max-w-[340px] leading-[1.5] drop-shadow-md font-medium">
               Book a free 30-minute consultation and let&apos;s discuss how our engineering expertise can elevate your business.
             </p>
          </div>
        </div>

        {/* Right Card (Form/Success) */}
        <div className="contact-card w-full md:w-[55%] relative overflow-hidden bg-[#F4EAE3] rounded-[32px]">
          <AnimatePresence mode="wait">
            {!success ? (
              <motion.form 
                key="contact-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                onSubmit={handleSubmit} 
                className="w-full h-full p-8 md:p-10 lg:p-12 flex flex-col z-10"
              >
                <div className="flex flex-col gap-4 mb-8">
                  <input value={name} onChange={(e)=>setName(e.target.value)} required type="text" placeholder="Name*" className="w-full bg-[#EAE0D5] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-[#2B180A]/20 transition-all placeholder-[#94877C] text-[#2B180A] text-[15px]" />
                  <input value={email} onChange={(e)=>setEmail(e.target.value)} required type="email" placeholder="Email*" className="w-full bg-[#EAE0D5] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-[#2B180A]/20 transition-all placeholder-[#94877C] text-[#2B180A] text-[15px]" />
                </div>

                <div className="flex flex-col gap-4 mb-8">
                  <label className="text-[#7A6C60] text-[15px] font-medium tracking-tight">What services are you interested in?</label>
                  <div className="flex flex-wrap gap-2.5">
                    <RadioPill name="service" value="Web Development" label="Web Development" selected={service} onChange={setService} />
                    <RadioPill name="service" value="Mobile Apps" label="Mobile Apps" selected={service} onChange={setService} />
                    <RadioPill name="service" value="Machine Learning" label="Machine Learning" selected={service} onChange={setService} />
                    <RadioPill name="service" value="Desktop Software" label="Desktop Software" selected={service} onChange={setService} />
                    <RadioPill name="service" value="UI/UX Design" label="UI/UX Design" selected={service} onChange={setService} />
                    <RadioPill name="service" value="All of the above" label="All of the above" selected={service} onChange={setService} />
                  </div>
                </div>

                <div className="flex flex-col gap-4 mb-8">
                  <label className="text-[#7A6C60] text-[15px] font-medium tracking-tight">What&apos;s your primary project goal?</label>
                  <div className="flex flex-wrap gap-2.5">
                    <RadioPill name="challenge" value="Launch a new product" label="Launch a new product" selected={challenge} onChange={setChallenge} />
                    <RadioPill name="challenge" value="Modernize existing system" label="Modernize existing system" selected={challenge} onChange={setChallenge} />
                    <RadioPill name="challenge" value="Improve user experience" label="Improve user experience" selected={challenge} onChange={setChallenge} />
                    <RadioPill name="challenge" value="Need a scalable solution" label="Need a scalable solution" selected={challenge} onChange={setChallenge} />
                  </div>
                </div>

                <div className="flex flex-col gap-6 mt-auto">
                  <textarea value={message} onChange={(e)=>setMessage(e.target.value)} required placeholder="Tell us about your business..." className="w-full bg-[#EAE0D5] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-[#2B180A]/20 transition-all placeholder-[#94877C] text-[#2B180A] min-h-[140px] resize-none text-[15px]" />
                  
                  <button disabled={isSubmitting} type="submit" className="w-full bg-[#27160A] hover:bg-black text-[#F6F0E9] rounded-xl py-4 flex items-center justify-center gap-2.5 font-semibold transition-colors text-[16px] shadow-sm disabled:opacity-70 disabled:cursor-not-allowed min-h-[58px]">
                    {isSubmitting ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-[#F6F0E9]/30 border-t-[#F6F0E9] rounded-full animate-spin" />
                        <span>Processing...</span>
                      </div>
                    ) : 'Book a call'}
                    {!isSubmitting && (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17L17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    )}
                  </button>                  
                  <p className="text-center text-[#94877C] text-[11px] font-medium mt-1">
                    By submitting, you agree to our <a href="/terms" className="font-semibold text-[#2B180A] relative inline-block after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[1px] after:bottom-0 after:left-0 after:bg-[#2B180A] after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left">terms of service</a>.
                  </p>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="success-message"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                className="w-full h-full p-10 md:p-14 flex flex-col items-center justify-center text-center min-h-[600px]"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', damping: 12 }}
                  className="w-20 h-20 bg-[#27160A] rounded-full flex items-center justify-center mb-8"
                >
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#F6F0E9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </motion.div>
                <h3 className="text-[32px] md:text-4xl font-serif text-[#2B180A] mb-4">Message Received!</h3>
                <p className="text-[#7A6C60] text-lg leading-relaxed max-w-[320px]">
                  Thank you for reaching out. We&apos;ll review your request and get back to you within 24 hours.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSuccess(false)}
                  className="mt-10 text-[#2B180A] font-semibold text-sm underline underline-offset-4 decoration-1 opacity-60 hover:opacity-100 transition-opacity"
                >
                  Send another message
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}