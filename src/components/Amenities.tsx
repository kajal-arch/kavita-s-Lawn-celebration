import React from 'react';
import { motion } from 'motion/react';
import { AMENITIES } from '../data';
import { Trees, Building2, ChefHat, Sparkles, CarFront, Volume2 } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Lawn: <Trees className="w-5 h-5 text-gold-200" />,
  Building: <Building2 className="w-5 h-5 text-gold-200" />,
  ChefHat: <ChefHat className="w-5 h-5 text-gold-200" />,
  Sparkles: <Sparkles className="w-5 h-5 text-gold-200" />,
  Car: <CarFront className="w-5 h-5 text-gold-200" />,
  Volume2: <Volume2 className="w-5 h-5 text-gold-200" />,
};

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 sheen-backdrop text-white relative overflow-hidden border-b border-white/10">
      
      {/* Orange Glass Glow Reflections */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-orange-500/[0.08] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] bg-orange-400/[0.06] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-200/80 font-sans text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
            World-class Standards
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white mb-6 [text-wrap:balance]">
            Designed for Flawless Hospitality
          </h2>
          <p className="text-stone-300 font-light font-sans max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Every square inch of Kavita's Lawn is curated to meet the highest expectations of high-society occasions, offering state-of-the-art backup, luxury, and logistics.
          </p>
          <div className="w-12 h-[1px] bg-white/25 mx-auto mt-6" />
        </div>

        {/* Grid Layout of Amenities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AMENITIES.map((amenity, index) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="glass-sheen-card p-8 flex flex-col justify-between group h-full relative transition-all duration-200"
            >
              <div>
                <div className="w-10 h-10 bg-white/[0.06] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                  {iconMap[amenity.iconName] || <Sparkles className="w-5 h-5 text-gold-200" />}
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-light italic text-white group-hover:text-gold-200 transition-colors mb-3">
                  {amenity.title}
                </h3>
                
                <p className="text-stone-300 text-sm font-light leading-relaxed mb-6">
                  {amenity.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono font-medium tracking-wide">
                <span className="text-gold-200 tabular-nums">{amenity.highlight}</span>
                <span className="text-stone-400 group-hover:text-stone-200 group-hover:translate-x-1 transition-all duration-200">
                  Verified Inclusions &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Secondary Informative Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 glass-sheen-panel p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <h4 className="font-serif text-lg sm:text-xl font-light italic text-white mb-2">
              Need a bespoke layout for a grand theatrical performance or exhibition?
            </h4>
            <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed">
              We provide deep structural blueprints, rigging coordinates, and customizable stage dimensions. Contact our primary on-site facility engineers to coordinate high-power logistics.
            </p>
          </div>
          <a
            href="#planner"
            className="px-6 py-3.5 shrink-0 bg-gold-300 text-[#050403] hover:bg-gold-200 font-bold text-xs uppercase tracking-[0.2em] transition-all whitespace-nowrap shadow-[0_0_24px_rgba(249,115,22,0.35)] hover:shadow-[0_0_32px_rgba(251,146,60,0.5)]"
          >
            Run Custom Layout Test
          </a>
        </motion.div>

      </div>
    </section>
  );
}
