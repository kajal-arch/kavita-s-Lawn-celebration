import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { Maximize2, X, Sparkles, Check, Image as ImageIcon } from 'lucide-react';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'wedding' | 'reception' | 'decor' | 'gourmet'>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories: { label: string; id: typeof selectedCategory }[] = [
    { label: 'Exquisite All', id: 'all' },
    { label: 'Wedding Galas', id: 'wedding' },
    { label: 'Receptions & Decks', id: 'reception' },
    { label: 'Thematic Decor', id: 'decor' },
    { label: 'Gourmet Gastronomy', id: 'gourmet' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const handleImageError = (id: string) => {
    setFailedImages(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section id="gallery" className="py-24 sheen-backdrop relative overflow-hidden border-b border-white/10">
      
      {/* Orange Glass Glow Reflections */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-orange-500/[0.08] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-orange-400/[0.06] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-200/80 font-sans text-xs uppercase tracking-[0.3em] font-semibold block mb-2">
            Visual Harmony & Inspiration
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white mb-6 [text-wrap:balance]">
            Explore Curated Masterpieces
          </h2>
          <p className="text-stone-300 font-light font-sans max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Take a stroll through our garden layouts, opulent crystal hall interior designs, fresh botanical centerpieces, and culinary spreads.
          </p>
          <div className="w-12 h-[1px] bg-white/25 mx-auto mt-6" />
        </div>

        {/* Filter Navigation Links list */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 mb-12 border-b border-white/10 pb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-1 py-2 text-xs uppercase tracking-[0.22em] font-semibold transition-all cursor-pointer pb-2 relative whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'text-gold-200 border-b-2 border-gold-200'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group relative glass-sheen-card overflow-hidden transition-all cursor-pointer flex flex-col justify-between"
                onClick={() => setActiveItem(item)}
              >
                
                {/* Image panel */}
                <div className="relative aspect-video overflow-hidden bg-[#0A0C10] shrink-0 border-b border-white/10">
                  {failedImages[item.id] ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-white/[0.06] via-transparent to-black/60 p-6 text-center">
                      <ImageIcon className="w-7 h-7 text-gold-200/70 mb-2" />
                      <span className="font-serif italic text-sm text-stone-300">{item.title}</span>
                    </div>
                  ) : (
                    <img
                      src={item.image}
                      alt={item.title}
                      onError={() => handleImageError(item.id)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  
                  {/* Smoked Glass overlay on hover */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 glass-sheen-panel text-white scale-95 group-hover:scale-100 transition-transform duration-300">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Category label */}
                  <span className="absolute top-3.5 left-3.5 bg-black/70 backdrop-blur-md text-gold-200 text-[10px] uppercase tracking-[0.22em] font-semibold py-1 px-3 border border-white/15">
                    {item.category}
                  </span>
                </div>

                {/* Narrative content block */}
                <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg sm:text-xl font-light italic text-white group-hover:text-gold-200 transition-colors select-none">
                      {item.title}
                    </h3>
                    <p className="text-stone-300 font-sans text-xs sm:text-sm font-light leading-relaxed line-clamp-2 select-none">
                      {item.description}
                    </p>
                  </div>

                  {item.capacity && (
                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-stone-300 tabular-nums">
                      <span>Max Area Capacity</span>
                      <span className="font-semibold text-gold-200">{item.capacity}</span>
                    </div>
                  )}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* LIGHTBOX MODAL TRIGGER */}
        <AnimatePresence>
          {activeItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
              onClick={() => setActiveItem(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 10 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="relative glass-sheen-panel bg-[#090B0E]/95 text-stone-100 overflow-hidden max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 max-h-[90vh] md:max-h-[82vh]"
                onClick={(e) => e.stopPropagation()}
              >
                
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close Preview"
                  className="absolute top-4 right-4 z-10 p-2 bg-black/70 hover:bg-black text-white cursor-pointer border border-white/20 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Left Side: Photo Frame */}
                <div className="md:col-span-7 bg-[#050608] relative max-h-[40vh] md:max-h-full">
                  {failedImages[activeItem.id] ? (
                    <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center bg-gradient-to-br from-white/[0.05] to-black p-8 text-center">
                      <ImageIcon className="w-10 h-10 text-gold-200/70 mb-3" />
                      <span className="font-serif italic text-lg text-stone-200">{activeItem.title}</span>
                    </div>
                  ) : (
                    <img
                      src={activeItem.image}
                      alt={activeItem.title}
                      onError={() => handleImageError(activeItem.id)}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Right Side: Narrative Details */}
                <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full border-t md:border-t-0 md:border-l border-white/10">
                  <div className="space-y-6">
                    <div>
                      <span className="text-gold-200 font-mono text-[10px] uppercase font-semibold tracking-widest block mb-2">
                        {activeItem.category} · Inclusions
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-light italic text-white">
                        {activeItem.title}
                      </h3>
                      <p className="text-stone-300 font-sans text-xs sm:text-sm font-light leading-relaxed mt-3">
                        {activeItem.description}
                      </p>
                    </div>

                    {activeItem.highlights && activeItem.highlights.length > 0 && (
                      <div className="space-y-3">
                        <span className="text-[10px] uppercase font-semibold text-gold-200 tracking-wider block">
                          Verified Area Highlights
                        </span>
                        <div className="space-y-2">
                          {activeItem.highlights.map((high, index) => (
                            <div key={index} className="flex items-center space-x-2 text-xs text-stone-200 font-sans">
                              <Check className="w-3.5 h-3.5 text-gold-200 shrink-0" />
                              <span className="font-light">{high}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeItem.capacity && (
                      <div className="p-3 bg-white/[0.04] flex items-center justify-between border border-white/10 text-xs font-mono text-stone-300 tabular-nums">
                        <span>Setup Space Limits</span>
                        <span className="font-bold text-gold-200">{activeItem.capacity}</span>
                      </div>
                    )}
                  </div>

                  {/* Immediate Action CTA */}
                  <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-2 mt-6">
                    <div className="text-[11px] text-stone-400 font-sans leading-tight">
                      Love this design?<br />Test estimates below.
                    </div>
                    <a
                      href="#planner"
                      onClick={() => setActiveItem(null)}
                      className="px-4 py-2.5 bg-gold-300 hover:bg-gold-200 text-[#050403] font-sans font-bold text-[10px] uppercase tracking-wider transition-all flex items-center space-x-1.5 whitespace-nowrap shadow-[0_0_20px_rgba(249,115,22,0.35)]"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Estimate Setup</span>
                    </a>
                  </div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
