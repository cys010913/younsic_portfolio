
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { useLanguage } from './LanguageContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverDark, setIsOverDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();
  
  useEffect(() => {
    const updateNavbarState = () => {
      setIsScrolled(window.scrollY > 50);
      const featuredEl = document.getElementById('featured-reel');
      if (featuredEl) {
        const rect = featuredEl.getBoundingClientRect();
        setIsOverDark(rect.top <= 64 && rect.bottom > 64);
      } else {
        setIsOverDark(false);
      }
    };

    updateNavbarState();
    window.addEventListener('scroll', updateNavbarState, { passive: true });
    window.addEventListener('resize', updateNavbarState);
    return () => {
      window.removeEventListener('scroll', updateNavbarState);
      window.removeEventListener('resize', updateNavbarState);
    };
  }, []);

  const getNavName = (id: string, defaultName: string) => {
    switch (id) {
      case 'featured-reel': return t.nav.featuredReel;
      case 'profile': return t.nav.profile;
      case 'demoreel': return t.nav.motion;
      case 'scripting': return t.nav.tool;
      case 'technical': return t.nav.engine;
      case 'art': return t.nav.art;
      default: return defaultName;
    }
  };

  const useDarkTheme = isOverDark && !isMenuOpen;

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      useDarkTheme
        ? isScrolled
          ? 'bg-[#0A0A0A]/85 backdrop-blur-xl py-3 border-b border-white/10 text-white'
          : 'bg-black/45 backdrop-blur-md py-3.5 md:py-4 border-b border-white/[0.08] text-white'
        : isScrolled || isMenuOpen
          ? 'bg-white/95 backdrop-blur-xl py-3 border-b border-black/[0.08] text-black shadow-[0_1px_0_rgba(0,0,0,0.03)]'
          : 'bg-white/80 backdrop-blur-md py-3.5 md:py-4 border-b border-black/[0.05] text-black'
    }`}>
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex justify-between items-center gap-6">
        <motion.a 
          href="#featured-reel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`text-lg sm:text-xl md:text-[22px] uppercase font-black tracking-[0.22em] font-mono shrink-0 transition-opacity hover:opacity-80 ${
            useDarkTheme ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]' : 'text-black'
          }`}
        >
          youn_sic
        </motion.a>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-7 xl:gap-9">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.id}
              href={`#${item.id}`}
              className={`relative text-[13px] xl:text-sm uppercase tracking-[0.14em] font-bold transition-colors duration-200 whitespace-nowrap py-1.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                useDarkTheme
                  ? 'text-white/85 hover:text-white after:bg-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]'
                  : 'text-black/70 hover:text-black after:bg-black'
              }`}
            >
              {getNavName(item.id, item.name)}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`lg:hidden p-2 -mr-2 rounded-sm transition-colors ${
            useDarkTheme ? 'text-white hover:bg-white/10' : 'text-black hover:bg-black/5'
          }`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="lg:hidden bg-white border-t border-black/10 overflow-hidden shadow-lg"
          >
            <div className="flex flex-col px-6 py-4">
              {NAV_ITEMS.map((item) => (
                <a 
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-base uppercase font-bold tracking-[0.22em] py-4 border-b border-black/[0.06] last:border-b-0 text-black/80 hover:text-black transition-colors"
                >
                  {getNavName(item.id, item.name)}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

