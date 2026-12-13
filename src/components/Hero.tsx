import { motion } from 'motion/react';
import { Compass, ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data';

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const statBadges = [
    { value: '2.2 Acres', label: 'Elysian Garden Lawn' },
    { value: '1,500 Guest', label: 'Seamless Capacity' },
    { value: '100% Silent', label: 'Generator Power Backup' },
    { value: '15+ Years', label: 'Prestige Celebrations' },
  ];

  return (
    <section id="hero-section" className="relative min-h-screen flex items-center justify-center bg-[#050608] overflow-hidden pt-20">
      
      {/* Background Image with Black Sheen Glass Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Kavita's Event Lawn Sunset Wedding Scene"
          className="w-full h-full object-cover object-center scale-105 opacity-70"
          referrerPolicy="no-referrer"
        />
        {/* Layered pure black & warm orange glass glow masks */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030305]/95 via-[#070506]/82 to-[#030305]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-[#030305]/35 to-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.18),transparent_58%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(251,146,60,0.12),transparent_55%)] pointer-events-none" />
      </div>

      {/* Main Narrative Canvas */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white flex flex-col justify-center min-h-[88vh]">
        
        {/* Estate Marker */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="inline-flex items-center space-x-3 glass-sheen-card px-5 py-2 text-stone-200 text-[11px] uppercase font-medium tracking-[0.22em] mb-8 w-fit"
        >
          <Compass className="w-3.5 h-3.5 text-gold-200" />
          <span>The Botanical Estate · Bhopal · Est. 1994</span>
        </motion.div>

        {/* Editorial Headline */}
        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.08] mb-6 [text-wrap:balance]"
          >
            Where <span className="italic font-light font-serif text-gold-200">nature</span> meets <span className="italic font-light font-serif text-gold-200">narrative</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: 'easeOut' }}
            className="text-stone-300 text-sm sm:text-lg font-sans font-light leading-relaxed max-w-2xl mb-10"
          >
            We specialize in prestigious heritage banqueting and bespoke botanical curations. From majestic emerald wedding lawns to our double-height pillarless Grand Hall, Kavita's Lawn offers an iconic backdrop for your monumental chapters.
          </motion.p>
        </div>

        {/* Hero Interactive Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-16"
        >
          <button
            onClick={() => handleScrollTo('#planner')}
            className="group relative inline-flex items-center justify-center bg-gold-300 text-[#050403] hover:bg-gold-200 border border-gold-300 font-bold px-8 py-4 text-xs uppercase tracking-[0.22em] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 shadow-[0_0_28px_rgba(249,115,22,0.4)] hover:shadow-[0_0_38px_rgba(251,146,60,0.55)]"
          >
            <span>Inquire & Cost Estimate</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => handleScrollTo('#vision')}
            className="inline-flex items-center justify-center glass-sheen-card text-white font-semibold px-8 py-4 text-xs uppercase tracking-[0.22em] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Compass className="w-4 h-4 mr-2 text-gold-200" />
            <span>Discover The Estate</span>
          </button>
        </motion.div>

        {/* Heritage Statistics Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="glass-sheen-panel p-6 sm:p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 lg:gap-8 md:divide-x md:divide-white/10">
            {statBadges.map((badge, idx) => (
              <div key={idx} className={`flex flex-col ${idx > 0 ? 'md:pl-6' : ''}`}>
                <span className="font-serif text-2xl lg:text-3xl font-light text-white tabular-nums">
                  {badge.value}
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-stone-300 font-sans mt-1.5">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Subtle glowing orange hairline horizon divider */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-400/35 to-transparent pointer-events-none z-10" />
    </section>
  );
}
