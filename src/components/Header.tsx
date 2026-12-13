import { useState, useEffect } from 'react';
import { Menu, X, Leaf, PhoneCall, Sparkles } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'The Sanctuary', href: '#vision' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Cost Planner', href: '#planner' },
    { name: 'FAQ', href: '#faq' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-sheen-bar py-3.5 text-stone-100'
          : 'bg-gradient-to-b from-black/85 via-black/45 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          
          {/* Brand Wordmark */}
          <a
            href="#"
            id="brand-logo"
            className="flex items-center space-x-2.5 group focus:outline-none whitespace-nowrap shrink-0"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="p-2 rounded-full bg-white/[0.06] border border-white/15 text-gold-200 transition-transform duration-500 group-hover:rotate-12">
              <Leaf className="w-4 h-4" />
            </div>
            <span className="font-serif text-xl sm:text-2xl font-light tracking-tight leading-none select-none text-white">
              Kavita's <span className="italic font-serif text-gold-200">Lawn</span>
            </span>
          </a>

          {/* Large Screen Nav Links */}
          <nav className="hidden lg:flex items-center gap-7" id="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] font-medium text-stone-300 hover:text-white transition-colors duration-200 relative py-1 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-gold-200 after:scale-x-0 hover:after:scale-x-100 after:origin-right hover:after:origin-left after:transition-transform after:duration-300"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Primary CTA */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <button
              id="header-cta-button"
              onClick={() => handleLinkClick('#planner')}
              className="relative group overflow-hidden px-5 py-2.5 bg-orange-500/15 hover:bg-gold-300 hover:text-[#050403] border border-orange-400/40 hover:border-gold-300 text-white text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center space-x-2 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 shadow-[0_0_20px_rgba(249,115,22,0.22)] hover:shadow-[0_0_28px_rgba(251,146,60,0.45)]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Plan Event & Rates</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center space-x-2 shrink-0">
            <a
              id="mobile-phone-trigger"
              href="tel:+917552440981"
              aria-label="Call Kavita's Lawn"
              className="p-2.5 rounded-full text-gold-200 hover:bg-white/10 transition-colors"
            >
              <PhoneCall className="w-5 h-5" />
            </a>
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-white hover:bg-white/10 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-black/75 backdrop-blur-sm transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden fixed top-0 right-0 h-full w-[280px] max-w-full z-50 bg-[#050406]/95 backdrop-blur-2xl border-l border-orange-400/20 shadow-[0_0_40px_rgba(249,115,22,0.18)] p-6 transition-transform duration-500 flex flex-col justify-between ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6">
            <div className="flex items-center space-x-2">
              <Leaf className="w-5 h-5 text-gold-200" />
              <span className="font-serif text-lg font-light text-white tracking-wide">
                Kavita's Lawn
              </span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 text-stone-400 hover:text-white rounded-md border border-white/10"
              aria-label="Close Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-stone-200 hover:text-gold-200 py-2 border-b border-white/10 transition-colors uppercase tracking-wider"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => handleLinkClick('#planner')}
            className="w-full text-center bg-gold-300 hover:bg-gold-200 text-[#050403] font-semibold py-3 rounded-none uppercase tracking-wider text-xs transition-all cursor-pointer shadow-[0_0_24px_rgba(249,115,22,0.35)]"
          >
            Calculate Event Budget
          </button>
          <div className="text-center text-[10px] text-stone-400 uppercase tracking-widest space-y-1">
            <p>Arera Colony, Bhopal 462016</p>
            <p className="mt-2 text-stone-200 font-mono">+91 755 244 0981</p>
          </div>
        </div>
      </div>
    </header>
  );
}
