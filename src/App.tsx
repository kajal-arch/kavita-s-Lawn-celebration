/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Amenities from './components/Amenities';
import Planner from './components/Planner';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import { 
  Instagram, 
  Facebook, 
  Youtube, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronUp, 
  Trees,
  Check
} from 'lucide-react';

export default function App() {
  const [subscribed, setSubscribed] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-transparent text-stone-100 antialiased selection:bg-gold-200 selection:text-[#07080A]">
      
      {/* Fixed Black Sheen Glass Header */}
      <Header />

      {/* Main Sections flow */}
      <main>
        <Hero />
        <About />
        <Amenities />
        <Gallery />
        <Planner />
        <Testimonials />
        <Contact />
      </main>

      {/* Black & Orange Glow Glass Footer */}
      <footer className="bg-black/70 backdrop-blur-2xl text-white pt-20 pb-10 border-t border-orange-400/20 relative overflow-hidden">
        
        <div className="absolute bottom-0 right-1/4 w-[420px] h-[420px] bg-orange-500/[0.09] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
            
            {/* Column 1: Brand Signature */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-full bg-white/[0.06] text-gold-200 border border-white/15">
                  <Trees className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-xl sm:text-2xl font-light tracking-wide text-white leading-none">
                    Kavita's <span className="text-gold-200 italic">Lawn</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-stone-400 mt-1 select-none">
                    PREMIUM EVENT SANCTUARY
                  </span>
                </div>
              </div>
              <p className="text-stone-300 text-xs sm:text-sm font-sans font-light leading-relaxed max-w-sm">
                Where manicured emerald meadows meet grand classic interiors. We establish the finest standard of banqueting and hospitality in Delhi NCR.
              </p>
              
              <div className="flex items-center space-x-3 pt-2">
                {[
                  { icon: <Instagram className="w-4 h-4" />, href: "https://instagram.com", label: "Instagram" },
                  { icon: <Facebook className="w-4 h-4" />, href: "https://facebook.com", label: "Facebook" },
                  { icon: <Youtube className="w-4 h-4" />, href: "https://youtube.com", label: "YouTube" }
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-full bg-white/[0.05] hover:bg-gold-200/15 border border-white/10 hover:border-gold-200/40 text-stone-300 hover:text-gold-200 transition-all text-xs"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Quick navigation links */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-serif text-xs uppercase tracking-[0.2em] font-semibold text-gold-200">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm font-sans font-light text-stone-300">
                {[
                  { name: 'Grounds Overview', href: '#vision' },
                  { name: 'Venue Amenities', href: '#amenities' },
                  { name: 'Inspiration Gallery', href: '#gallery' },
                  { name: 'Interactive Estimator', href: '#planner' },
                  { name: 'FAQ & Policies', href: '#contact-and-faq' }
                ].map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="hover:text-gold-200 transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact & Address details */}
            <div className="lg:col-span-3 space-y-4 relative">
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-serif text-xs uppercase tracking-[0.2em] font-semibold text-gold-200 pt-1">
                  Concierge Office
                </h4>
                <div className="shrink-0 bg-white p-1 border border-orange-400/30 shadow-[0_0_14px_rgba(249,115,22,0.2)]">
                  <img
                    src="/assets/aistudio/Untitled_9c44fb98.png"
                    alt="Concierge Contact QR Code"
                    className="w-14 h-14 object-contain block"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <ul className="space-y-4 text-xs sm:text-sm font-sans font-light text-stone-300">
                <li className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-gold-200 shrink-0 mt-0.5" />
                  <span>12, Green Meadows Parkway, Sector 12 Corridor, Delhi NCR Belt</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-gold-200 shrink-0" />
                  <a href="tel:+18005555296" className="hover:text-gold-200 transition-colors">+1 (800) 555-5296</a>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-gold-200 shrink-0" />
                  <a href="mailto:registry@kavitaslawn.com" className="hover:text-gold-200 transition-colors">registry@kavitaslawn.com</a>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-serif text-xs uppercase tracking-[0.2em] font-semibold text-gold-200">
                Stay Inspired
              </h4>
              <p className="text-stone-300 text-xs font-sans font-light leading-relaxed">
                Join our private catalog mailing list to receive seasonal decor trend books and holiday preview invites.
              </p>
              
              {subscribed ? (
                <div className="flex items-center space-x-2 p-3 border border-gold-200/30 bg-gold-200/10 text-xs text-gold-200">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Subscribed to Kavita's Luxe Registry.</span>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubscribed(true);
                    (e.target as HTMLFormElement).reset();
                  }}
                  className="flex items-stretch border border-white/15 hover:border-white/30 overflow-hidden focus-within:border-gold-200 transition-all p-1 bg-white/[0.04]"
                >
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    required
                    className="bg-transparent text-xs text-white px-3 py-2 w-full focus:outline-none placeholder:text-stone-500"
                  />
                  <button
                    type="submit"
                    className="px-4 bg-gold-300 hover:bg-gold-200 text-[#050403] font-bold text-xs cursor-pointer transition-all shadow-[0_0_16px_rgba(249,115,22,0.3)]"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Bottom rights */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-400">
            
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>© 2026 Kavita's Lawn & Banquets. All rights reserved.</span>
              <span aria-hidden="true">·</span>
              <span className="text-stone-300">Delhi NCR & Bhopal</span>
            </div>

            <button
              onClick={handleScrollToTop}
              className="flex items-center space-x-1.5 px-3 py-1.5 border border-white/15 hover:border-white/30 bg-white/[0.05] text-stone-300 hover:text-white transition-all text-xs cursor-pointer"
            >
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>

          </div>

        </div>
      </footer>

    </div>
  );
}
