"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import { ArrowUpRight, Target, Users, Zap, Heart, Plus, Percent } from 'lucide-react';

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const values = [
  {
    icon: <Target className="w-5 h-5" />,
    title: 'Precision & Purpose',
    description: 'We don’t build just to build. Every line of code and every pixel serves a strategic purpose to drive your business forward.'
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Speed to Impact',
    description: 'We move fast without breaking things. Our agile methodologies ensure we deliver measurable results in weeks, not months.'
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: 'True Partnership',
    description: 'We act as an extension of your team. Your goals become our goals, and we collaborate closely at every step of the journey.'
  },
  {
    icon: <Heart className="w-5 h-5" />,
    title: 'Craftsmanship',
    description: 'We care deeply about the quality of our work. From invisible backend architecture to the finest front-end details.'
  }
];

interface AboutStats {
  yearsExperience?: string;
  teamMembers?: string;
  projectsDelivered?: string;
  globalClients?: string;
  awardsWon?: string;
  clientRetention?: string;
}

export default function AboutClient({ stats }: { stats?: AboutStats }) {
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
    { value: ensureSuffix(stats?.clientRetention, "99%", "%"), label: "Client Retention" }
  ];

  const renderValueWithIcon = (value: string) => {
    const num = value.replace(/[+%]/g, '');
    const hasPlus = value.includes('+');
    const hasPercent = value.includes('%');
    
    return (
      <div className="flex items-center">
        <span>{num}</span>
        <span className="flex flex-col ml-1">
          {hasPlus && <Plus className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 opacity-70 stroke-[3px]" />}
          {hasPercent && <Percent className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 opacity-70 stroke-[3px]" />}
        </span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F0E9] text-[#2B180A] pt-32 pb-24 px-6 sm:px-8 lg:px-12 selection:bg-[#2B180A] selection:text-[#F6F0E9]">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mb-16 lg:mb-24 max-w-4xl"
        >
          <motion.div variants={fadeUpVariants} className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-10 bg-[#2B180A]/30"></span>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#2B180A]/70">About Us</span>
          </motion.div>
          <motion.h1 variants={fadeUpVariants} className="text-5xl sm:text-6xl lg:text-8xl font-serif leading-[0.95] tracking-tight mb-8">
            Building the <br />
            <span className="text-[#2B180A]/40 italic">future</span> of digital.
          </motion.h1>
          <motion.p variants={fadeUpVariants} className="text-lg sm:text-xl text-[#2B180A]/70 max-w-2xl leading-relaxed font-light">
            We are an independent digital agency that blends strategic thinking, cutting-edge engineering, and beautiful design to help ambitious brands scale.
          </motion.p>
        </motion.div>

        {/* Massive Hero Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-[24px] sm:rounded-[40px] overflow-hidden mb-24 lg:mb-32 bg-[#E5DCD0]/30 group"
        >
          <Image 
            src="/Images/landing/2.png" 
            alt="Arviro Team Showcase" 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-[2000ms] ease-out" 
            priority 
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-1000" />
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 lg:mb-32 pt-12 border-t border-[#2B180A]/10"
        >
          {displayStats.map((stat, index) => (
            <motion.div key={index} variants={fadeUpVariants} className="flex flex-col">
              <div className="text-4xl lg:text-5xl font-serif tracking-tight text-[#2B180A] mb-2">
                {renderValueWithIcon(stat.value)}
              </div>
              <div className="text-[#2B180A]/60 font-medium text-xs tracking-wide uppercase">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Our Story Section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-24 lg:mb-32"
        >
          <div className="lg:col-span-4 flex items-start">
            <h2 className="text-[#2B180A]/60 font-semibold tracking-widest text-[10px] uppercase flex items-center gap-3">
              <span className="w-4 h-[1px] bg-[#2B180A]/30"></span>
              Our Story
            </h2>
          </div>
          <div className="lg:col-span-8">
            <h3 className="text-3xl md:text-4xl font-serif leading-tight mb-8 text-[#2B180A]">
              We started with a simple belief: great software shouldn&apos;t require compromising on beautiful design.
            </h3>
            <div className="space-y-6 text-base md:text-lg text-[#2B180A]/70 leading-relaxed font-light">
              <p>
                Founded by a tight-knit group of engineers and designers, Arviro was born out of frustration with the status quo. We saw too many products that functioned well but looked uninspired, or looked beautiful but failed under pressure.
              </p>
              <p>
                We decided to bridge that gap. Today, we partner with visionary founders and established enterprises alike to build digital experiences that are fundamentally robust and undeniably captivating. We believe that when engineering and design work in perfect harmony, the result is nothing short of magical.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Core Values Section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-24 lg:mb-32"
        >
          <div className="lg:col-span-4 flex items-start">
            <h2 className="text-[#2B180A]/60 font-semibold tracking-widest text-[10px] uppercase flex items-center gap-3">
              <span className="w-4 h-[1px] bg-[#2B180A]/30"></span>
              Core Values
            </h2>
          </div>
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
              {values.map((value, index) => (
                <div key={index} className="flex flex-col">
                  <div className="w-12 h-12 rounded-full border border-[#2B180A]/10 bg-[#E5DCD0]/30 flex items-center justify-center mb-6 text-[#2B180A]">
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-serif mb-3 tracking-tight text-[#2B180A]">{value.title}</h4>
                  <p className="text-sm text-[#2B180A]/70 leading-relaxed font-light">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Meet the Team Section */}
        <section className="mt-24 lg:mt-32">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariants}
            className="mb-12 flex flex-col items-start"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-10 bg-[#2B180A]/30"></span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#2B180A]/70">Our Leadership</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-serif tracking-tight text-[#2B180A]">
              Talented people doing their <br />
              <span className="italic text-[#2B180A]/40">best work.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            {/* Team Member 1: Hemanshu Patil */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#2B180A] rounded-[32px] p-10 lg:p-16 text-[#F6F0E9] flex flex-col justify-between min-h-[450px] group"
            >
              <div>
                <div className="w-12 h-[1px] bg-orange-400 mb-8" />
                <h3 className="text-5xl lg:text-6xl font-serif mb-4 tracking-tight">Hemanshu Patil</h3>
                <p className="text-[#F6F0E9]/50 text-xs font-semibold uppercase tracking-[0.2em]">Lead Developer</p>
              </div>
              
              <div className="pt-16">
                <p className="text-[#F6F0E9]/20 text-[10px] uppercase tracking-[0.2em] mb-4">Work Email</p>
                <a 
                  href="mailto:hemanshuypatil@gmail.com" 
                  className="group/mail flex items-center justify-between border-b border-white/10 pb-6 hover:border-white transition-colors duration-500"
                >
                  <span className="text-xl lg:text-2xl font-light tracking-tight">hemanshuypatil@gmail.com</span>
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover/mail:bg-[#F6F0E9] group-hover/mail:text-[#2B180A] transition-all duration-500">
                    <ArrowUpRight className="w-5 h-5 group-hover/mail:rotate-45 transition-transform duration-500" />
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Team Member 2: Atharva Patil */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#E5DCD0] rounded-[32px] p-10 lg:p-16 text-[#2B180A] flex flex-col justify-between min-h-[450px] group"
            >
              <div>
                <div className="w-12 h-[1px] bg-[#2B180A]/20 mb-8" />
                <h3 className="text-5xl lg:text-6xl font-serif mb-4 tracking-tight">Atharva Patil</h3>
                <p className="text-[#2B180A]/50 text-xs font-semibold uppercase tracking-[0.2em]">Developer + Digital Analyzer</p>
              </div>
              
              <div className="pt-16">
                <p className="text-[#2B180A]/30 text-[10px] uppercase tracking-[0.2em] mb-4">Work Email</p>
                <a 
                  href="mailto:atharva1592005@gmail.com" 
                  className="group/mail flex items-center justify-between border-b border-[#2B180A]/10 pb-6 hover:border-[#2B180A] transition-colors duration-500"
                >
                  <span className="text-xl lg:text-2xl font-light tracking-tight">atharva1592005@gmail.com</span>
                  <div className="w-12 h-12 rounded-full border border-[#2B180A]/10 flex items-center justify-center group-hover/mail:bg-[#2B180A] group-hover/mail:text-[#F6F0E9] transition-all duration-500">
                    <ArrowUpRight className="w-5 h-5 group-hover/mail:rotate-45 transition-transform duration-500" />
                  </div>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          className="mt-24 lg:mt-32 pt-20 border-t border-[#2B180A]/10 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#2B180A]/20 text-[10px] font-semibold uppercase tracking-widest mb-6 bg-[#E5DCD0]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse" />
            Available for new projects
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-tight mb-6 max-w-xl">
            Let&apos;s build something <span className="italic text-[#2B180A]/50">extraordinary.</span>
          </h2>
          <Link 
            href="/contact" 
            className="group relative inline-flex items-center justify-center px-6 py-3 bg-[#2B180A] text-[#F6F0E9] overflow-hidden rounded-full font-medium text-sm transition-transform hover:scale-105 duration-300"
          >
            <span className="absolute inset-0 w-full h-full bg-[#3d2410] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
            <span className="relative flex items-center gap-2">
              Start a conversation
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </span>
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
