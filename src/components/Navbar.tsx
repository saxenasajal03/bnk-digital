import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, Calculator } from 'lucide-react';
import { playFuturisticClick, playSpiritualChime } from '../utils/sound';
import { getAssetPath } from '../utils/assets';

interface NavbarProps {
  onOpenConsultation?: () => void;
  onOpenCalculator?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenCalculator }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 24);
  });

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Our Story', href: '#heritage' },
    { name: 'Leadership', href: '#leadership' },
    { name: 'Careers', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#06080f]/88 backdrop-blur-xl border-b border-white/[0.08] shadow-xl'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a 
            href="#" 
            onClick={() => playFuturisticClick()} 
            className="flex items-center space-x-3 group"
          >
            <div className="relative w-10 h-10 rounded-full p-0.5 bg-white/10 border border-white/15 group-hover:border-cyan-400/60 transition-all duration-300">
              <img
                src={getAssetPath('assets/bnk_emblem.png')}
                alt="BNK Digital Logo"
                className="w-full h-full object-cover rounded-full bg-[#06080f]"
              />
            </div>

            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-lg tracking-wider text-white group-hover:text-cyan-300 transition-colors">
                BNK <span className="text-gradient-cyan-magenta">DIGITAL</span>
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-tight">
                Baba Neeb Karori Digital Agency
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => playFuturisticClick()}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 relative group"
              >
                <span>{link.name}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-cyan-400 group-hover:w-full transition-all duration-200" />
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden sm:flex items-center space-x-3">
            {onOpenCalculator && (
              <button
                onClick={() => {
                  playFuturisticClick();
                  onOpenCalculator();
                }}
                className="hidden lg:flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/[0.04] border border-white/10 text-slate-200 hover:bg-white/[0.08] hover:border-white/20 transition-all"
                title="Open Growth & ROI Calculator"
              >
                <Calculator className="w-3.5 h-3.5 text-cyan-400" />
                <span>ROI Calculator</span>
              </button>
            )}

            <a
              href="#contact"
              onClick={() => {
                playSpiritualChime();
                if (onOpenConsultation) onOpenConsultation();
              }}
              className="px-5 py-2 rounded-xl text-xs font-heading font-bold text-white bg-trishul-gradient shadow-[0_6px_20px_-6px_rgba(0,229,255,0.4)] hover:shadow-[0_8px_24px_-4px_rgba(255,153,0,0.45)] transition-all duration-200 active:scale-[0.98]"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => {
                playFuturisticClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200"
              aria-label="Open Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden glass-panel border-b border-white/10 mt-3 px-6 py-6 overflow-hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    playFuturisticClick();
                    setMobileMenuOpen(false);
                  }}
                  className="text-base font-medium text-slate-200 hover:text-cyan-300 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              {onOpenCalculator && (
                <button
                  onClick={() => {
                    playFuturisticClick();
                    setMobileMenuOpen(false);
                    onOpenCalculator();
                  }}
                  className="text-left text-base font-medium text-cyan-300 hover:text-cyan-200"
                >
                  ROI Calculator
                </button>
              )}
              <a
                href="#contact"
                onClick={() => {
                  playSpiritualChime();
                  setMobileMenuOpen(false);
                  if (onOpenConsultation) onOpenConsultation();
                }}
                className="w-full py-3 rounded-xl bg-cyan-400 text-slate-950 font-heading font-bold text-center text-sm"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
