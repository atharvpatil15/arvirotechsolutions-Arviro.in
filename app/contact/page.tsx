"use client";

import { motion, Variants, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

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

const budgetOptions = [
  { value: 'under-5k', label: 'Below ₹5,000' },
  { value: '5k-10k', label: '₹5,000 - ₹10,000' },
  { value: '10k-20k', label: '₹10,000 - ₹20,000' },
  { value: '20k+', label: '₹20,000+' }
];

export default function ContactPage() {
  const [selectedBudget, setSelectedBudget] = useState('Select a range');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project_type: 'Web Development',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.project_type,
          challenge: selectedBudget,
          message: formData.message
        }),
      });
      if (res.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', project_type: 'Web Development', message: '' });
        setSelectedBudget('Select a range');
      }
    } catch (err) {
      console.error(err);
    }
    setIsSubmitting(false);
  };

  return (
    <div suppressHydrationWarning className="min-h-screen bg-[#F6F0E9] text-[#2B180A] pt-32 pb-24 px-6 sm:px-8 lg:px-12 selection:bg-[#2B180A] selection:text-[#F6F0E9]">
      <div suppressHydrationWarning className="max-w-[1200px] mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mb-16 lg:mb-24 max-w-4xl"
        >
          <motion.div variants={fadeUpVariants} className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-10 bg-[#2B180A]/30"></span>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#2B180A]/70">Contact Us</span>
          </motion.div>
          <motion.h1 variants={fadeUpVariants} className="text-5xl sm:text-6xl lg:text-8xl font-serif leading-[0.95] tracking-tight mb-8">
            Let&apos;s start a <br />
            <span className="text-[#2B180A]/40 italic">conversation.</span>
          </motion.h1>
          <motion.p variants={fadeUpVariants} className="text-lg sm:text-xl text-[#2B180A]/70 max-w-2xl leading-relaxed font-light">
            Whether you have a specific project in mind or just want to explore possibilities, our team is ready to listen and help you build something extraordinary.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
          
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col gap-12"
          >
            <div>
              <h3 className="text-[#2B180A]/60 font-semibold tracking-widest text-[10px] uppercase mb-6 flex items-center gap-3">
                <span className="w-4 h-[1px] bg-[#2B180A]/30"></span>
                Get in Touch
              </h3>
              <div className="space-y-8">
                <a href="mailto:arviro.techsolutions@gmail.com" className="group flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-[#2B180A]/10 bg-[#E5DCD0]/30 flex items-center justify-center shrink-0 group-hover:bg-[#2B180A] group-hover:text-[#F6F0E9] transition-colors duration-300">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Email</p>
                    <p className="text-[#2B180A]/70 font-light text-sm group-hover:text-[#2B180A] transition-colors">arviro.techsolutions@gmail.com</p>
                  </div>
                </a>

                <a href="tel:+919405852141" className="group flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-[#2B180A]/10 bg-[#E5DCD0]/30 flex items-center justify-center shrink-0 group-hover:bg-[#2B180A] group-hover:text-[#F6F0E9] transition-colors duration-300">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Phone</p>
                    <p className="text-[#2B180A]/70 font-light text-sm group-hover:text-[#2B180A] transition-colors">+91 94058 52141</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border border-[#2B180A]/10 bg-[#E5DCD0]/30 flex items-center justify-center shrink-0 text-[#2B180A]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Office</p>
                    <p className="text-[#2B180A]/70 font-light text-sm leading-relaxed">
                      Nashik, Maharashtra
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Container */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 relative min-h-[600px]"
          >
            <div className="bg-[#E5DCD0]/40 rounded-[32px] overflow-hidden border border-[#2B180A]/5 h-full">
              <AnimatePresence mode="wait">
                {!success ? (
                  <motion.form 
                    key="contact-page-form"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, filter: 'blur(10px)', transition: { duration: 0.4 } }}
                    className="p-8 sm:p-12 flex flex-col gap-8 h-full" 
                    onSubmit={handleSubmit}
                  >
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-xs font-semibold uppercase tracking-widest text-[#2B180A]/70 ml-2">Your Name</label>
                        <input 
                          required
                          type="text" 
                          id="name" 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="Jane Doe" 
                          className="w-full bg-white/50 border border-[#2B180A]/10 rounded-2xl px-6 py-4 outline-none focus:border-[#2B180A]/40 focus:bg-white transition-all text-sm placeholder:text-[#2B180A]/30"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-[#2B180A]/70 ml-2">Email Address</label>
                        <input 
                          required
                          type="email" 
                          id="email" 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="jane@company.com" 
                          className="w-full bg-white/50 border border-[#2B180A]/10 rounded-2xl px-6 py-4 outline-none focus:border-[#2B180A]/40 focus:bg-white transition-all text-sm placeholder:text-[#2B180A]/30"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold uppercase tracking-widest text-[#2B180A]/70 ml-2">Project Type</label>
                      <div className="flex flex-wrap gap-3">
                        {['Web Development', 'Mobile App', 'Desktop Application', 'AI Integration', 'Other'].map((type) => (
                          <label key={type} className="cursor-pointer">
                            <input 
                              type="radio" 
                              name="project_type" 
                              className="peer sr-only" 
                              value={type} 
                              checked={formData.project_type === type}
                              onChange={(e) => setFormData({...formData, project_type: e.target.value})}
                            />
                            <div className="px-5 py-2.5 rounded-full border border-[#2B180A]/10 text-xs font-medium peer-checked:bg-[#2B180A] peer-checked:text-[#F6F0E9] peer-checked:border-[#2B180A] hover:border-[#2B180A]/30 transition-all bg-white/30">
                              {type}
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Custom Select Dropdown */}
                    <div className="flex flex-col gap-2 relative">
                      <label className="text-xs font-semibold uppercase tracking-widest text-[#2B180A]/70 ml-2">Estimated Budget</label>
                      <div 
                        className={`w-full bg-white/50 border ${isDropdownOpen ? 'border-[#2B180A]/40 bg-white' : 'border-[#2B180A]/10'} rounded-2xl px-6 py-4 cursor-pointer flex justify-between items-center transition-all text-sm`}
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      >
                        <span className={selectedBudget === 'Select a range' ? 'text-[#2B180A]/30' : 'text-[#2B180A]'}>
                          {selectedBudget}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-[#2B180A]/50 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                      </div>
                      
                      {isDropdownOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-[#2B180A]/10 shadow-xl overflow-hidden z-20"
                        >
                          {budgetOptions.map((option) => (
                            <div 
                              key={option.value}
                              className="px-6 py-3 text-sm hover:bg-[#E5DCD0]/30 cursor-pointer transition-colors"
                              onClick={() => {
                                setSelectedBudget(option.label);
                                setIsDropdownOpen(false);
                              }}
                            >
                              {option.label}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs font-semibold uppercase tracking-widest text-[#2B180A]/70 ml-2">Project Details</label>
                      <textarea 
                        required
                        id="message" 
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="Tell us about your goals, timeline, and what you're hoping to achieve..." 
                        className="w-full bg-white/50 border border-[#2B180A]/10 rounded-2xl px-6 py-4 outline-none focus:border-[#2B180A]/40 focus:bg-white transition-all text-sm placeholder:text-[#2B180A]/30 resize-none"
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative inline-flex items-center justify-center px-8 py-5 bg-[#2B180A] text-[#F6F0E9] overflow-hidden rounded-2xl font-medium text-sm transition-transform hover:scale-[1.02] duration-300 w-full sm:w-auto self-start mt-2 disabled:opacity-70 disabled:cursor-not-allowed min-h-[60px]"
                    >
                      <span className="absolute inset-0 w-full h-full bg-[#3d2410] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                      <span className="relative flex items-center gap-3">
                        {isSubmitting ? (
                          <div className="flex items-center gap-2.5">
                            <div className="w-4 h-4 border-2 border-[#F6F0E9]/30 border-t-[#F6F0E9] rounded-full animate-spin" />
                            <span>Sending message...</span>
                          </div>
                        ) : (
                          <>
                            Send Message
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                          </>
                        )}
                      </span>
                    </button>

                  </motion.form>
                ) : (
                  <motion.div 
                    key="contact-page-success"
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="p-8 sm:p-12 flex flex-col items-center justify-center text-center h-full min-h-[500px]"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', damping: 12, stiffness: 200 }}
                      className="w-20 h-20 bg-[#2B180A] rounded-full flex items-center justify-center mb-8"
                    >
                      <CheckCircle2 className="w-10 h-10 text-[#F6F0E9]" strokeWidth={1.5} />
                    </motion.div>
                    <h3 className="text-3xl font-serif text-[#2B180A] mb-4">Inquiry Received</h3>
                    <p className="text-[#2B180A]/60 text-lg leading-relaxed max-w-[400px]">
                      Your vision is now on our radar. Our engineering team will review your project details and reach out within 24 hours.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSuccess(false)}
                      className="mt-12 text-sm font-semibold text-[#2B180A] border-b border-[#2B180A]/20 hover:border-[#2B180A] transition-colors pb-1"
                    >
                      Send another message
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
