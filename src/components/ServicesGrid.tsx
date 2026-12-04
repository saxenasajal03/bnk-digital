import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Share2, 
  Palette, 
  Video, 
  PenTool, 
  Target, 
  Landmark, 
  Mic2, 
  Sparkles, 
  TrendingUp, 
  ArrowUpRight,
  CheckCircle2, 
  Maximize2,
  X,
  Send,
  Zap
} from 'lucide-react';
import { playFuturisticClick, playSpiritualChime } from '../utils/sound';

export interface ServiceCardData {
  number: number;
  title: string;
  tagline: string;
  borderColor: string;
  glowColor: string;
  neonClass: string;
  iconBg: string;
  badgeColor: string;
  leftIcon: React.ElementType;
  rightIcon: React.ElementType;
  features: string[];
  description: string;
}

interface ServicesGridProps {
  onSelectServiceForContact?: (serviceName: string) => void;
  onOpenPosterModal?: () => void;
}

const servicesList: ServiceCardData[] = [
  {
    number: 1,
    title: 'Social Media Management',
    tagline: 'Build Your Brand. Engage Your Audience.',
    borderColor: 'border-cyan-400',
    glowColor: 'shadow-[0_0_25px_rgba(0,242,254,0.35)]',
    neonClass: 'hover:border-cyan-300 hover:shadow-[0_0_35px_rgba(0,242,254,0.6)]',
    iconBg: 'bg-cyan-500/10 text-cyan-400 border border-cyan-400/30',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40',
    leftIcon: Share2,
    rightIcon: TrendingUp,
    features: [
      'Content Strategy',
      'Post Scheduling',
      'Engagement & Growth',
      'Analytics & Reporting',
    ],
    description: 'Complete monthly stewardship of your presence across Instagram, Facebook, LinkedIn, X, and YouTube with algorithm-paced scheduling and authentic community growth.',
  },
  {
    number: 2,
    title: 'Graphic Designing',
    tagline: 'Creative Designs. Lasting Impressions.',
    borderColor: 'border-pink-500',
    glowColor: 'shadow-[0_0_25px_rgba(255,0,128,0.35)]',
    neonClass: 'hover:border-pink-400 hover:shadow-[0_0_35px_rgba(255,0,128,0.6)]',
    iconBg: 'bg-pink-500/10 text-pink-400 border border-pink-400/30',
    badgeColor: 'bg-pink-500/20 text-pink-300 border border-pink-400/40',
    leftIcon: Palette,
    rightIcon: ArrowUpRight,
    features: [
      'Posters & Flyers',
      'Social Media Graphics',
      'Branding & Logo Design',
      'Print & Digital Assets',
    ],
    description: 'High-converting graphics and brand identity systems that command instant attention in crowded feeds and offline billboards.',
  },
  {
    number: 3,
    title: 'Reel & Video Editing',
    tagline: 'Turn Moments Into Impact.',
    borderColor: 'border-cyan-400',
    glowColor: 'shadow-[0_0_25px_rgba(0,242,254,0.35)]',
    neonClass: 'hover:border-cyan-300 hover:shadow-[0_0_35px_rgba(0,242,254,0.6)]',
    iconBg: 'bg-cyan-500/10 text-cyan-400 border border-cyan-400/30',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40',
    leftIcon: Video,
    rightIcon: Zap,
    features: [
      'Dynamic Reels & Shorts',
      'Promos & Ads',
      'Motion Graphics',
      'Subtitles & Captions',
    ],
    description: 'Viral short-form vertical video editing with 4K color grading, kinetic sound effects, and hook-optimized retention pacing.',
  },
  {
    number: 4,
    title: 'Content Writing',
    tagline: 'Words That Connect. Content That Converts.',
    borderColor: 'border-pink-500',
    glowColor: 'shadow-[0_0_25px_rgba(255,0,128,0.35)]',
    neonClass: 'hover:border-pink-400 hover:shadow-[0_0_35px_rgba(255,0,128,0.6)]',
    iconBg: 'bg-pink-500/10 text-pink-400 border border-pink-400/30',
    badgeColor: 'bg-pink-500/20 text-pink-300 border border-pink-400/40',
    leftIcon: PenTool,
    rightIcon: Sparkles,
    features: [
      'Social Media Content',
      'Blog Posts & Articles',
      'Website Copy',
      'Product Descriptions',
    ],
    description: 'Persuasive copywriting and thought-leadership articles crafted to communicate your authentic authority and guide visitors toward conversion.',
  },
  {
    number: 5,
    title: 'Meta Ads & Digital Promotion',
    tagline: 'Targeted Reach. Better ROI.',
    borderColor: 'border-cyan-400',
    glowColor: 'shadow-[0_0_25px_rgba(0,242,254,0.35)]',
    neonClass: 'hover:border-cyan-300 hover:shadow-[0_0_35px_rgba(0,242,254,0.6)]',
    iconBg: 'bg-cyan-500/10 text-cyan-400 border border-cyan-400/30',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40',
    leftIcon: Target,
    rightIcon: TrendingUp,
    features: [
      'Targeted Lead Generation',
      'Campaigns with Key Metrics',
      'Performance Monitoring',
      'ROI Focused Strategy',
    ],
    description: 'Precision-targeted paid campaigns on Facebook & Instagram Ads Manager engineered for maximum Return on Ad Spend (ROAS).',
  },
  {
    number: 6,
    title: 'Political Digital Management',
    tagline: 'Stronger Presence. Greater Impact.',
    borderColor: 'border-pink-500',
    glowColor: 'shadow-[0_0_25px_rgba(255,0,128,0.35)]',
    neonClass: 'hover:border-pink-400 hover:shadow-[0_0_35px_rgba(255,0,128,0.6)]',
    iconBg: 'bg-pink-500/10 text-pink-400 border border-pink-400/30',
    badgeColor: 'bg-pink-500/20 text-pink-300 border border-pink-400/40',
    leftIcon: Landmark,
    rightIcon: ArrowUpRight,
    features: [
      'Leader Branding',
      'Full Page Management',
      'Strategic Campaigns',
      'Social Media Handling',
    ],
    description: 'Comprehensive digital strategy and narrative architecture for political representatives, electoral campaigns, and public leaders across Uttar Pradesh and India.',
  },
  {
    number: 7,
    title: 'Voice-Over & Promotional Content',
    tagline: 'Your Message. Our Voice.',
    borderColor: 'border-cyan-400',
    glowColor: 'shadow-[0_0_25px_rgba(0,242,254,0.35)]',
    neonClass: 'hover:border-cyan-300 hover:shadow-[0_0_35px_rgba(0,242,254,0.6)]',
    iconBg: 'bg-cyan-500/10 text-cyan-400 border border-cyan-400/30',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40',
    leftIcon: Mic2,
    rightIcon: Zap,
    features: [
      'Professional Female Voice-overs',
      'Promotional Audio for Sales & Ads',
      'Explainer Videos',
      'Brand Storytelling',
    ],
    description: 'Studio-recorded narration and audio commercials delivering clarity, charisma, and emotional depth to your video advertisements.',
  },
  {
    number: 8,
    title: 'Digital Invitation & Card Design',
    tagline: 'Beautiful Designs for Every Occasion.',
    borderColor: 'border-pink-500',
    glowColor: 'shadow-[0_0_25px_rgba(255,0,128,0.35)]',
    neonClass: 'hover:border-pink-400 hover:shadow-[0_0_35px_rgba(255,0,128,0.6)]',
    iconBg: 'bg-pink-500/10 text-pink-400 border border-pink-400/30',
    badgeColor: 'bg-pink-500/20 text-pink-300 border border-pink-400/40',
    leftIcon: Sparkles,
    rightIcon: ArrowUpRight,
    features: [
      'Wedding Invitations',
      'Birthday Cards',
      'Event Invitations',
      'Festival Greetings',
    ],
    description: 'Exquisite digital e-invites and animated greeting cards designed for high-profile weddings, corporate summits, and cultural celebrations.',
  },
];

export const ServicesGrid: React.FC<ServicesGridProps> = ({ 
  onSelectServiceForContact, 
  onOpenPosterModal 
}) => {
  const [selectedService, setSelectedService] = useState<ServiceCardData | null>(null);

  const handleCardClick = (service: ServiceCardData) => {
    playSpiritualChime();
    setSelectedService(service);
  };

  const handleBookService = (serviceName: string) => {
    playFuturisticClick();
    setSelectedService(null);
    if (onSelectServiceForContact) onSelectServiceForContact(serviceName);
    const elem = document.getElementById('contact');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const accentMap: Record<number, { icon: string; dot: string; tag: string }> = {
    1: { icon: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30', dot: 'bg-cyan-400', tag: 'text-cyan-400' },
    2: { icon: 'bg-violet-500/10 text-violet-400 border-violet-500/30', dot: 'bg-violet-400', tag: 'text-violet-400' },
    3: { icon: 'bg-pink-500/10 text-pink-400 border-pink-500/30', dot: 'bg-pink-400', tag: 'text-pink-400' },
    4: { icon: 'bg-amber-500/10 text-amber-400 border-amber-500/30', dot: 'bg-amber-400', tag: 'text-amber-400' },
    5: { icon: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30', dot: 'bg-cyan-400', tag: 'text-cyan-400' },
    6: { icon: 'bg-amber-500/10 text-amber-400 border-amber-500/30', dot: 'bg-amber-400', tag: 'text-amber-400' },
    7: { icon: 'bg-violet-500/10 text-violet-400 border-violet-500/30', dot: 'bg-violet-400', tag: 'text-violet-400' },
    8: { icon: 'bg-pink-500/10 text-pink-400 border-pink-500/30', dot: 'bg-pink-400', tag: 'text-pink-400' },
  };

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-[#03050c]/60 backdrop-blur-[2px] overflow-hidden border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#080c18] border border-white/10 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Trishul Growth Architecture</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-[-0.025em]">
            The 8 Core <span className="text-gradient-trishul">Digital Services</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
            Everything you need to build, scale, and command lasting market presence online.
          </p>
        </div>

        {/* Interactive Spotlight 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {servicesList.map((service) => {
            const LeftIcon = service.leftIcon;
            const RightIcon = service.rightIcon;
            const accent = accentMap[service.number] || accentMap[1];

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: ((service.number - 1) % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                onMouseMove={handleCardMouseMove}
                onClick={() => handleCardClick(service)}
                className="spotlight-card group cursor-pointer rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden"
              >
                <div className="relative z-10">
                  {/* Top Row: Tabular Number & Crisp Vector Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center space-x-3">
                      <span className="font-heading font-bold text-xs text-slate-300 tabular-nums px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10">
                        {String(service.number).padStart(2, '0')}
                      </span>
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center border ${accent.icon}`}>
                        <LeftIcon className="w-4 h-4" />
                      </div>
                      {(service.number === 3 || service.number === 5 || service.number === 6) && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/25">
                          Popular
                        </span>
                      )}
                    </div>

                    <div className="text-slate-500 group-hover:text-white transition-colors">
                      <RightIcon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Service Title & Tagline */}
                  <h3 className="font-heading text-xl font-bold text-white tracking-tight mb-1 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-400 mb-5">
                    {service.tagline}
                  </p>

                  {/* Deliverables */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-6">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-xs text-slate-300">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${accent.dot}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Action Note */}
                <div className="relative z-10 pt-3.5 border-t border-white/[0.07] flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span>View strategy &amp; deliverables</span>
                  <span className={`${accent.tag} font-semibold group-hover:translate-x-0.5 transition-transform`}>
                    Details &rarr;
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-xl rounded-2xl p-6 sm:p-8 bg-[#080c18] border border-white/15 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-trishul-gradient" />

              <button
                onClick={() => {
                  playFuturisticClick();
                  setSelectedService(null);
                }}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/[0.05] text-slate-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/25 tabular-nums">
                  SERVICE {String(selectedService.number).padStart(2, '0')}
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold text-white tracking-tight mb-1">
                {selectedService.title}
              </h3>
              <p className="text-xs text-amber-300 font-medium mb-4">
                {selectedService.tagline}
              </p>

              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                {selectedService.description}
              </p>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] mb-6">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                  Included Execution Deliverables
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedService.features.map((feat, i) => (
                    <div key={i} className="flex items-center space-x-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleBookService(selectedService.title)}
                  className="flex-1 py-3 px-5 rounded-xl font-heading font-bold text-xs bg-trishul-gradient text-white shadow-lg"
                >
                  Inquire For This Service
                </button>
                <a
                  href={`https://wa.me/917235836153?text=Hello%20BNK%20Digital,%20I%20am%20interested%20in%20${encodeURIComponent(selectedService.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 rounded-xl font-semibold text-xs bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25 flex items-center justify-center transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
