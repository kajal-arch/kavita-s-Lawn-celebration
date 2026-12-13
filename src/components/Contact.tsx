import React, { useState } from 'react';
import { FAQS } from '../data';
import { 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  CalendarDays
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [activeFaqId, setActiveFaqId] = useState<string | null>("fq1");
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Venue Booking',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(p => ({ ...p, [name]: value }));
    if (errors[name]) {
      setErrors(p => ({ ...p, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name.';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email.';
    }
    if (!formData.message.trim() || formData.message.length < 5) {
      newErrors.message = 'Please write a message (at least 5 characters).';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitting(true);
      setTimeout(() => {
        setSubmitting(false);
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          subject: 'General Venue Booking',
          message: ''
        });
      }, 900);
    }
  };

  const toggleFaq = (id: string) => {
    setActiveFaqId(prevId => prevId === id ? null : id);
  };

  return (
    <section id="contact-and-faq" className="sheen-backdrop py-24 relative overflow-hidden border-b border-white/10">
      
      {/* Orange Glass Glows */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-orange-500/[0.08] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-orange-400/[0.06] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: FAQ & Directory - 7 Columns */}
          <div className="lg:col-span-7 space-y-12">
            
            <div id="faq">
              <span className="text-gold-200/80 font-sans text-xs uppercase tracking-[0.25em] font-semibold block mb-2">
                Questions & Policies
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-tight text-white mb-3 [text-wrap:balance]">
                Prestige Venue Guidelines
              </h2>
              <p className="text-stone-300 text-xs sm:text-sm font-sans font-light leading-relaxed max-w-xl">
                Review core operating bylaws, food and beverage guidelines, sound decibel timelines, and reservation protocols.
              </p>
              <div className="w-12 h-[1px] bg-white/25 mt-4 mb-8" />

              {/* Accordion List */}
              <div className="space-y-4">
                {FAQS.map((faq) => {
                  const isOpen = activeFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="glass-sheen-card overflow-hidden transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full text-left px-6 py-4.5 flex items-center justify-between hover:bg-white/[0.03] cursor-pointer select-none focus:outline-none"
                      >
                        <span className="font-serif font-light italic text-sm sm:text-base text-white pr-4">
                          {faq.question}
                        </span>
                        <span className="p-1.5 bg-white/[0.06] border border-white/10 text-gold-200 shrink-0">
                          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <div className="px-6 pb-6 pt-3 text-stone-300 font-light font-sans text-xs sm:text-sm leading-relaxed border-t border-white/10">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct contact directory cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
              
              <div className="glass-sheen-card p-5 flex items-start space-x-4">
                <div className="p-3 bg-white/[0.06] border border-white/10 text-gold-200 shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-stone-400 block font-semibold mb-1">
                    The Venue Sanctum
                  </span>
                  <p className="font-medium text-xs sm:text-sm text-white leading-snug">
                    Kavita's Lawn, Green Meadows Parkway, Sector 12 Corridor, Gurugram, Delhi NCR
                  </p>
                </div>
              </div>

              <div className="glass-sheen-card p-5 flex items-start space-x-4">
                <div className="p-3 bg-white/[0.06] border border-white/10 text-gold-200 shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-stone-400 block font-semibold mb-1">
                    Viewing Appointments
                  </span>
                  <p className="font-medium text-xs sm:text-sm text-white leading-snug">
                    Morning 10:00 AM – Sunset 07:00 PM<br />
                    <span className="text-[11px] text-gold-200 font-normal font-sans">Open 7 days (prior lock required)</span>
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT: Direct Message Form / Coordinates - 5 Columns */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-sheen-panel p-6 sm:p-8 relative overflow-hidden">
              <div className="border-b border-white/10 pb-4 mb-6">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold-200 font-semibold block mb-1">
                  Connect Outdoors
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-light italic text-white">
                  Secure Consultation Slot
                </h3>
                <p className="text-stone-400 text-xs font-light leading-tight mt-1">
                  Prefer a direct inquiry? Send us your message below.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form-contact"
                    onSubmit={handleFormSubmit}
                    className="space-y-4"
                  >
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-gold-200">Your Full Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Aarav Mehta"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full p-3 border bg-white/[0.04] text-white placeholder:text-stone-500 text-xs sm:text-sm focus:border-gold-200 focus:outline-none transition-all ${
                          errors.name ? 'border-red-400' : 'border-white/15'
                        }`}
                      />
                      {errors.name && <p className="text-red-400 text-[10px] font-mono mt-0.5">{errors.name}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-gold-200">Your Email Address</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="name@domain.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full p-3 border bg-white/[0.04] text-white placeholder:text-stone-500 text-xs sm:text-sm focus:border-gold-200 focus:outline-none transition-all ${
                          errors.email ? 'border-red-400' : 'border-white/15'
                        }`}
                      />
                      {errors.email && <p className="text-red-400 text-[10px] font-mono mt-0.5">{errors.email}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-gold-200">Inquiry Subject Focus</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-white/15 bg-white/[0.04] text-white text-xs sm:text-sm focus:border-gold-200 focus:outline-none transition-all font-sans"
                      >
                        <option className="bg-[#0B0D11] text-white" value="General Venue Booking">General Venue Booking</option>
                        <option className="bg-[#0B0D11] text-white" value="Birthday Celebration Inquiry">Birthday Celebration Inquiry</option>
                        <option className="bg-[#0B0D11] text-white" value="Catering & Food Menu Spec">Catering & Food Menu Spec</option>
                        <option className="bg-[#0B0D11] text-white" value="External Caterer Approval">External Caterer Approval</option>
                        <option className="bg-[#0B0D11] text-white" value="Wedding Planner Collaboration">Wedding Planner Collaboration</option>
                        <option className="bg-[#0B0D11] text-white" value="Site Walk Appointment">Site Tour Appointment</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-gold-200">Your Message Details</label>
                      <textarea
                        name="message"
                        rows={3}
                        placeholder="I'm planning an engagement soirée with around 250 guests..."
                        value={formData.message}
                        onChange={handleInputChange}
                        className={`w-full p-3 border bg-white/[0.04] text-white placeholder:text-stone-500 text-xs sm:text-sm focus:border-gold-200 focus:outline-none transition-all ${
                          errors.message ? 'border-red-400' : 'border-white/15'
                        }`}
                      />
                      {errors.message && <p className="text-red-400 text-[10px] font-mono mt-0.5">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 mt-2 bg-gold-300 hover:bg-gold-200 text-[#050403] font-sans font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2 disabled:opacity-70 shrink-0 cursor-pointer shadow-[0_0_24px_rgba(249,115,22,0.35)] hover:shadow-[0_0_32px_rgba(251,146,60,0.5)]"
                    >
                      {submitting ? (
                        <div className="w-5 h-5 border-2 border-[#07080A]/30 border-t-[#07080A] rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send Inquiry Message</span>
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-12 h-12 bg-gold-200/10 border border-gold-200/30 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6 text-gold-200" />
                    </div>
                    <div className="space-y-1">
                      <span className="font-serif text-lg font-medium text-white block">Message Sent Successfully!</span>
                      <p className="text-stone-300 text-xs font-light max-w-xs mx-auto leading-relaxed">
                        Thank you. We have saved your inquiry. A scheduling agent will call back shortly to organize a site welcome.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2 text-[11px] underline font-bold uppercase tracking-wider text-gold-200 hover:text-white focus:outline-none cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Coordinates & Directions card */}
            <div className="glass-sheen-card p-6 relative overflow-hidden">
              <div className="relative z-20 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-gold-200">
                      <CalendarDays className="w-4 h-4" />
                      <span className="text-[10px] font-mono uppercase tracking-[0.15em] font-semibold">Coordinates & Directions</span>
                    </div>
                    <h4 className="font-serif text-lg font-light italic text-white">Private Tours Navigation</h4>
                  </div>
                  <div className="shrink-0 bg-white p-1 border border-orange-400/30 shadow-[0_0_16px_rgba(249,115,22,0.2)]">
                    <img
                      src="/assets/aistudio/Untitled_9c44fb98.png"
                      alt="Contact QR Code"
                      className="w-16 h-16 object-contain block"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                
                <p className="text-stone-300 text-xs font-light leading-relaxed">
                  Searching on Google Maps? Drop <span className="font-medium text-gold-200">"Kavita's Lawn Banquets sector 12 corridor"</span> into your navigation app. Our entrance flags are visible past the main boulevard roundabout.
                </p>

                <div className="pt-3 flex items-center justify-between text-xs border-t border-white/10 font-mono text-stone-300 tabular-nums">
                  <span>Lat: 28.4089° N</span>
                  <span>Lng: 77.0428° E</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
