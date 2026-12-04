import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Flame, ShieldCheck } from 'lucide-react';
import { playFuturisticClick, playSpiritualChime } from '../utils/sound';
import { getAssetPath } from '../utils/assets';
import { MobileHeroShowcase } from './MobileHeroShowcase';

interface HeroProps {
  onOpenConsultation?: () => void;
  onOpenPosterModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onOpenPosterModal }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3D Perspective Tilt calculation
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 140, damping: 18 });
  const mouseYSpring = useSpring(y, { stiffness: 140, damping: 18 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['12deg', '-12deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-12deg', '12deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const marqueeItems = [
    'SOCIAL MEDIA MANAGEMENT',
    'PAGE GROWTH & ENGAGEMENT',
    'CONTENT CREATION',
    'BRAND MARKETING',
    'DIGITAL SOLUTIONS',
    'POLITICAL STRATEGY',
    'META ADS ROAS',
    '4K REEL PRODUCTION',
  ];

  return (
    <section className="relative pt-28 sm:pt-36 pb-20 flex flex-col justify-center items-center overflow-hidden bg-transparent">
      {/* Directional Logo-Matched Atmospheric Vignette (Cyan-Violet Left, Saffron-Gold Right) */}
      <div className="absolute top-0 -left-32 w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(0,229,255,0.16)_0%,rgba(124,58,237,0.08)_45%,transparent_72%)] pointer-events-none -z-10" />
      <div className="absolute top-10 -right-32 w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(255,153,0,0.15)_0%,rgba(255,31,122,0.08)_45%,transparent_72%)] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        
        {/* Asymmetric Editorial 12-Column Hero Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mb-14">
          
          {/* Left Column (7 cols): High-Impact Display Headline & Dual CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Tracked Brand Eyebrow matching logo */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-[#080c18] border border-white/10 text-slate-200 text-xs font-semibold tracking-[0.14em] uppercase mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-trishul-gradient" />
              <span>BNK Digital • Lucknow HQ</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="font-heading font-black text-4xl sm:text-5xl lg:text-[3.65rem] xl:text-[4.25rem] text-white tracking-[-0.03em] leading-[1.06]"
            >
              Your Vision. <br className="hidden sm:block" />
              Our Strategy.{' '}
              <span className="text-gradient-trishul">
                Real Growth.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-5 text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl"
            >
              Let&apos;s build your digital presence with high-velocity 4K reels, precision Meta Ad funnels, and authoritative political &amp; brand storytelling—zero bots, 100% organic accountability.
            </motion.p>

            {/* Paired Primary (Trishul Gradient) + Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#services"
                onClick={() => playFuturisticClick()}
                className="group relative inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-xl bg-trishul-gradient text-white font-heading font-bold text-sm tracking-wide shadow-[0_10px_30px_-8px_rgba(0,229,255,0.4)] hover:shadow-[0_14px_36px_-6px_rgba(255,153,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>Explore 8 Core Services</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                onClick={() => {
                  playSpiritualChime();
                  if (onOpenConsultation) onOpenConsultation();
                }}
                className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#080c18] hover:bg-[#0e1426] border border-white/15 hover:border-amber-400/50 text-white font-heading font-semibold text-sm tracking-tight transition-all duration-200 active:scale-[0.98]"
              >
                <span>Book Strategy Call</span>
              </a>
            </motion.div>

            {/* Grounded Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 text-xs text-slate-400"
            >
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>100% Organic &amp; Bot-Free</span>
              </div>
              <div className="tabular-nums">
                <span className="text-amber-300 font-bold">6.8x</span> Avg. Meta ROAS
              </div>
              <div className="tabular-nums">
                <span className="text-white font-bold">8</span> Specialized Verticals
              </div>
            </motion.div>
          </div>

          {/* Right Column (5 cols): Sculptural 3D BNK Trishul Emblem */}
          <div className="lg:col-span-5 flex justify-center items-center py-4">
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-72 sm:w-88 md:w-[24rem] aspect-square select-none cursor-grab active:cursor-grabbing"
            >
              {/* Luminous Logo-Matched Halo Behind Emblem */}
              <div className="absolute -inset-6 rounded-full bg-[conic-gradient(from_180deg,rgba(0,229,255,0.22),rgba(124,58,237,0.18),rgba(255,31,122,0.18),rgba(255,153,0,0.22),rgba(0,229,255,0.22))] blur-2xl opacity-70 pointer-events-none" />

              {/* Dual-Tone Trishul Spectrum Orbital Ring */}
              <div
                className="absolute -inset-4 rounded-full p-[1.5px] opacity-85 animate-spin-slow pointer-events-none"
                style={{
                  background: 'conic-gradient(from 180deg, #00e5ff, #7c3aed, #ff1f7a, #ff9900, transparent 75%, #00e5ff)',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              <div 
                className="absolute -inset-8 rounded-full border border-dashed border-white/15 pointer-events-none" 
                style={{ animation: 'spin 40s linear infinite reverse' }} 
              />

              {/* Central Emblem */}
              <div 
                style={{ transform: 'translateZ(40px)' }}
                className="w-full h-full rounded-full p-2 bg-[#04060e] border border-white/20 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.95)] flex items-center justify-center relative overflow-hidden"
              >
                <img
                  src={getAssetPath('assets/bnk_emblem.png')}
                  alt="BNK Digital Circular 3D Trishul Emblem"
                  className="w-full h-full object-contain rounded-full hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              {/* Anchored Glass Impact Pill */}
              <div
                style={{ transform: 'translateZ(56px)' }}
                className="hidden sm:flex items-center space-x-3 absolute -bottom-3 -right-2 px-4 py-2.5 rounded-2xl bg-[#080c18]/90 backdrop-blur-xl border border-white/15 shadow-2xl"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <div className="text-[11px] leading-tight tabular-nums">
                  <div className="font-heading font-bold text-white">6.8x Avg. ROAS</div>
                  <div className="text-slate-400">5.2M+ Organic &amp; Ad Reach</div>
                </div>
              </div>

              {/* Dynamic Trishul Ground Reflection */}
              <div
                className={`absolute -bottom-5 left-1/2 -translate-x-1/2 w-52 h-6 bg-trishul-gradient rounded-full blur-2xl pointer-events-none transition-all duration-300 ${
                  isHovered ? 'opacity-50 scale-110' : 'opacity-25 scale-100'
                }`}
              />
            </motion.div>
          </div>

        </div>

        {/* Logo Pillars Live Marquee Strip */}
        <div className="w-full overflow-hidden border-y border-white/[0.08] bg-[#080c18]/70 py-3.5 mb-14 rounded-2xl">
          <div className="animate-marquee flex items-center space-x-8">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <div key={idx} className="flex items-center space-x-8 shrink-0">
                <span className="font-heading text-xs font-bold tracking-[0.18em] text-slate-300">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-trishul-gradient" />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Hero Screens Showcase - Services in Action */}
        <MobileHeroShowcase 
          onOpenConsultation={onOpenConsultation}
          onOpenPosterModal={onOpenPosterModal}
        />

        {/* Baba Neeb Karori Heritage Card */}
        <motion.div
          id="heritage"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full rounded-3xl p-6 sm:p-10 bg-[#080c18] border border-amber-500/25 shadow-2xl overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-amber-400 to-orange-500 opacity-80" />
          <div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-amber-500/[0.07] to-transparent pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Column: Heritage Ethos Text */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-2">
                  <Flame className="w-4 h-4 text-amber-400" />
                  <span>Baba Neeb Karori Heritage</span>
                </span>
                <span className="text-sm font-devanagari font-bold text-amber-300/90">
                  ॥ जय बाबा नीब करोरी ॥
                </span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
                Spiritual Truth Meets{' '}
                <span className="text-gradient-gold">Exponential Digital Growth</span>
              </h2>

              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-2xl mb-5">
                Dedicated with deep reverence to Baba Neeb Karori &amp; Kainchi Dham. BNK Digital weaves organic flow, 
                universal love, transparent ethics, and high-velocity digital technology into scalable brand dominance. 
                Zero fake bots. Zero hollow promises. Authentic compounding results.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400">
                <span className="flex items-center space-x-2 text-slate-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Lucknow Headquarters (226010)</span>
                </span>
                <span className="text-slate-700">|</span>
                <span className="text-amber-300 font-devanagari">सोच डिजिटल... काम दमदार!</span>
              </div>
            </div>

            {/* Right Column: Portrait of Baba Neeb Karori & Kainchi Dham */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 shadow-xl max-w-sm w-full group">
                <img
                  src={getAssetPath('assets/bnk_banner.png')}
                  alt="Baba Neeb Karori & Kainchi Dham Heritage"
                  className="w-full h-48 sm:h-56 object-cover object-right group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3.5 text-xs font-semibold text-amber-200">
                  Kainchi Dham Sacred Inspiration
                </div>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
