import { motion } from 'motion/react';
import { BANQUET_IMAGE } from '../data';
import { ShieldCheck, Snowflake, MapPin, Sparkles } from 'lucide-react';

export default function About() {
  const coreValues = [
    {
      icon: <Snowflake className="w-5 h-5 text-gold-200" />,
      title: "Climate-Controlled Freedom",
      tag: "VIP Standard",
      desc: "Our grand pillarless hall features silent high-tonnage HVAC systems so your wedding parties remain pristine, comfortable, and beautifully cool under all weather."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-gold-200" />,
      title: "Secure & Dual Private Wings",
      desc: "Complete privacy with dual security checkpoints, fully equipped personal bridal suites, and separate VIP access docks to prevent cross-event flows."
    },
    {
      icon: <MapPin className="w-5 h-5 text-gold-200" />,
      title: "The Ultimate Greenbelt Location",
      desc: "Conveniently situated along the Delhi NCR express corridor. Away from traffic noise, yet easily connected, offering massive open horizons and fresh clean air."
    }
  ];

  return (
    <section id="vision" className="py-24 sheen-backdrop relative overflow-hidden border-b border-white/10">
      
      {/* Orange Glass Glow Sweeps */}
      <div className="absolute top-12 right-0 w-96 h-96 bg-orange-500/[0.08] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-400/[0.06] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-gold-200/80 font-sans text-xs uppercase tracking-[0.3em] font-semibold block mb-2"
          >
            A Sanctuary of Grandeur
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white mb-6 [text-wrap:balance]"
          >
            Crafting Legendary Memories Under the Open Skies
          </motion.h2>
          <div className="w-12 h-[1px] bg-white/25 mx-auto mt-6" />
        </div>

        {/* Column Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column Story - 7 columns */}
          <div className="lg:col-span-7 space-y-8 flex flex-col justify-center">
            <div>
              <span className="font-serif text-2xl font-light italic text-gold-200 block mb-4">
                The Heritage of Kavita's Lawn
              </span>
              <p className="text-stone-300 font-sans font-light leading-relaxed text-base sm:text-lg mb-4">
                Founded with a singular vision of offering deep, natural luxury, Kavita's Lawn is Bhopal’s premier banquet sanctuary. We combine pristine, manicured 2.2-acre landscapes with the spectacular architecture of our air-conditioned Grand Banquet Hall.
              </p>
              <p className="text-stone-400 font-sans font-light leading-relaxed text-base">
                Whether you envision walking down a candlelit tree pavilion aisle, exchanging vows beneath a starry sky, or dining lavishly under crystal chandeliers, our lawn provides the immaculate architectural canvas to construct your dream theme.
              </p>
            </div>

            {/* In-view features in Black Sheen Glass cards */}
            <div className="space-y-4">
              {coreValues.map((val, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.12 }}
                  className="glass-sheen-card p-5 flex items-start space-x-4 transition-all duration-200"
                >
                  <div className="p-2.5 bg-white/[0.06] border border-white/10 text-gold-200 shrink-0 mt-0.5">
                    {val.icon}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-base font-light italic text-white tracking-wide">
                        {val.title}
                      </h3>
                      {val.tag && (
                        <>
                          <span className="text-stone-500" aria-hidden="true">·</span>
                          <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-gold-200">
                            {val.tag}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-stone-300/90 text-xs sm:text-sm mt-1.5 leading-relaxed font-sans font-light">
                      {val.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column Image frame - 5 columns */}
          <div className="lg:col-span-5 relative flex items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full overflow-hidden glass-sheen-panel p-2 z-10"
            >
              <div className="relative overflow-hidden">
                <img
                  src={BANQUET_IMAGE}
                  alt="Kavita's Lawn Deluxe Banquet Hall Interior Dinner"
                  className="w-full object-cover aspect-[4/5] hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />
                <div className="absolute inset-4 border border-white/20 pointer-events-none" />

                {/* Float Badge overlay */}
                <div className="absolute bottom-5 left-5 right-5 glass-sheen-panel p-4 text-white flex items-center space-x-3.5">
                  <div className="p-2.5 bg-gold-300 text-[#050403] shrink-0 shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gold-200 block">
                      Indoor Grandeur
                    </span>
                    <span className="font-serif text-sm font-medium text-white">
                      Pillarless Luxury up to 800 guests
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Subtle orange glow offset glass frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-orange-400/20 -z-0 pointer-events-none hidden sm:block" />
          </div>

        </div>

      </div>
    </section>
  );
}
