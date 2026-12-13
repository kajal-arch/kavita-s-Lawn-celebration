import { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { Star, Quote, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  return (
    <section id="testimonials" className="py-24 sheen-backdrop relative overflow-hidden border-b border-white/10">
      
      {/* Orange Glass Glow Reflections */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-orange-500/[0.08] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-orange-400/[0.06] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title details */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-200/80 font-sans text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
            The Golden Register
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white mb-6 [text-wrap:balance]">
            Praise From Our VIP Hosts
          </h2>
          <p className="text-stone-300 font-light font-sans max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Read original testimonies from newly-wedded couples, proud parents, and veteran corporate event directors who experienced the magic of Kavita's Lawn.
          </p>
          <div className="w-12 h-[1px] bg-white/25 mx-auto mt-6" />
        </div>

        {/* Testimonials Card Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {TESTIMONIALS.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: index * 0.12 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="glass-sheen-card p-8 flex flex-col justify-between h-full relative group transition-all"
            >
              
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-1">
                    {[...Array(test.rating)].map((_, id) => (
                      <Star key={id} className="w-4 h-4 text-gold-200 fill-gold-200" />
                    ))}
                  </div>
                  <Quote className="w-7 h-7 text-white/15 group-hover:text-gold-200/40 transition-colors" />
                </div>

                <p className="text-stone-200 text-xs sm:text-sm font-light leading-relaxed mb-6 font-sans italic select-none">
                  "{test.text}"
                </p>
              </div>

              {/* Author metadata panel */}
              <div className="pt-6 border-t border-white/10 flex items-center space-x-4">
                
                <div className="w-11 h-11 rounded-full overflow-hidden border border-gold-200/40 bg-white/[0.06] flex items-center justify-center shrink-0">
                  {failedAvatars[test.id] ? (
                    <span className="font-serif text-sm text-gold-200">
                      {test.name.charAt(0)}
                    </span>
                  ) : (
                    <img
                      src={test.image}
                      alt={test.name}
                      onError={() => setFailedAvatars(prev => ({ ...prev, [test.id]: true }))}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <h4 className="font-serif text-sm sm:text-base font-medium text-white truncate">
                    {test.name}
                  </h4>
                  <div className="text-xs text-stone-400 font-normal flex flex-wrap items-center gap-x-1.5 mt-0.5 font-sans">
                    <span className="text-gold-200">{test.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{test.eventType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px]">{test.eventDate}</span>
                  </div>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

        {/* Dynamic Highlight Badge card */}
        <div className="mt-16 text-center max-w-xl mx-auto p-6 glass-sheen-panel">
          <div className="flex items-center justify-center space-x-2 text-gold-200 mb-2">
            <Sparkles className="w-4 h-4 text-gold-200" />
            <span className="font-serif text-base font-medium text-white">5.0 Star Rated Host Rating</span>
          </div>
          <p className="text-xs text-stone-300 font-light font-sans max-w-md mx-auto leading-relaxed">
            A 100% satisfaction rating on WeddingWire, Justdial, and Google Local Business listings across Delhi NCR wedding venues since 2011.
          </p>
        </div>

      </div>
    </section>
  );
}
