import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Heart,
  MessageCircle,
  Share2,
  TrendingUp,
  BarChart3,
  Sparkles,
  CheckCircle2,
  Smartphone,
  Award,
  ArrowRight,
  Flame,
  Film,
  Landmark,
  Palette,
  Repeat2,
} from 'lucide-react';
import { playFuturisticClick } from '../utils/sound';
import { getAssetPath } from '../utils/assets';

type ServiceTab = 'reels' | 'ads' | 'political' | 'social' | 'graphics';

interface MobileHeroShowcaseProps {
  onOpenConsultation?: () => void;
  onOpenPosterModal?: () => void;
}

export const MobileHeroShowcase: React.FC<MobileHeroShowcaseProps> = ({
  onOpenConsultation,
  onOpenPosterModal,
}) => {
  const [activeTab, setActiveTab] = useState<ServiceTab>('reels');

  const tabs: { id: ServiceTab; label: string; icon: React.ElementType }[] = [
    { id: 'reels', label: '4K Reel Editing', icon: Film },
    { id: 'ads', label: 'Meta Ads & ROAS', icon: TrendingUp },
    { id: 'political', label: 'Political Media', icon: Landmark },
    { id: 'social', label: 'Social Growth', icon: Share2 },
    { id: 'graphics', label: 'Graphic & Identity', icon: Palette },
  ];

  return (
    <div className="w-full my-16 sm:my-24 relative">
      {/* Section Sub-Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-cyan-300 text-xs font-medium tracking-wide mb-3"
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Mobile-First Creative Engine</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight"
        >
          Our Services in Action on{' '}
          <span className="text-gradient-cyan-magenta">Mobile Screens</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="text-sm text-slate-400 mt-2.5 leading-relaxed"
        >
          High-retention 4K vertical formats, algorithmic pacing, and conversion-focused ad funnels engineered for modern attention spans.
        </motion.p>
      </div>

      {/* Motion Shared-Element Service Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-12 px-4 max-w-4xl mx-auto">
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-[#0b101d] border border-white/10">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  playFuturisticClick();
                  setActiveTab(tab.id);
                }}
                className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors duration-200 flex items-center space-x-1.5 ${
                  isActive ? 'text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMobileServiceTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-trishul-gradient"
                  />
                )}
                <TabIcon className={`w-3.5 h-3.5 relative z-10 ${isActive ? 'text-white' : ''}`} />
                <span className={`relative z-10 ${isActive ? 'text-white' : ''}`}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean 3-Screen Device Stage */}
      <div className="relative max-w-5xl mx-auto px-4 flex items-center justify-center">
        {/* Left Peripheral Mobile Screen (Desktop only) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 0.55, x: 0 }}
          whileHover={{ opacity: 0.9, y: -4 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onClick={() => {
            playFuturisticClick();
            setActiveTab('reels');
          }}
          className="hidden lg:block absolute left-10 w-60 h-[470px] rounded-[38px] p-2 bg-[#11182b] border border-white/10 shadow-2xl -rotate-6 z-0 cursor-pointer transition-opacity"
        >
          <div className="w-full h-full rounded-[30px] bg-[#06080f] overflow-hidden flex flex-col p-3.5 border border-white/5 relative">
            <div className="w-16 h-3.5 bg-black rounded-full mx-auto mb-3" />
            <div className="text-[10px] text-cyan-400 font-semibold uppercase tracking-wider mb-1.5">
              Reel Production
            </div>
            <div className="flex-1 rounded-2xl bg-slate-900/90 p-3.5 flex flex-col justify-end relative overflow-hidden border border-white/5">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30"
                style={{ backgroundImage: `url(${getAssetPath('assets/bnk_banner.png')})` }}
              />
              <div className="relative z-10 space-y-1.5">
                <span className="inline-block px-2 py-0.5 rounded-md text-[9px] bg-white/10 text-white font-semibold">
                  4K Reel Cut
                </span>
                <p className="text-xs text-white font-semibold leading-snug">
                  National Campaign Narrative Cut
                </p>
                <div className="flex items-center space-x-3 text-[10px] text-slate-300 tabular-nums pt-1">
                  <span className="inline-flex items-center space-x-1">
                    <Heart className="w-3 h-3 text-rose-400" />
                    <span>184K</span>
                  </span>
                  <span className="inline-flex items-center space-x-1">
                    <MessageCircle className="w-3 h-3 text-cyan-400" />
                    <span>9.2K</span>
                  </span>
                  <span className="inline-flex items-center space-x-1">
                    <Repeat2 className="w-3 h-3 text-emerald-400" />
                    <span>41K</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Peripheral Mobile Screen (Desktop only) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 0.55, x: 0 }}
          whileHover={{ opacity: 0.9, y: -4 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onClick={() => {
            playFuturisticClick();
            setActiveTab('ads');
          }}
          className="hidden lg:block absolute right-10 w-60 h-[470px] rounded-[38px] p-2 bg-[#11182b] border border-white/10 shadow-2xl rotate-6 z-0 cursor-pointer transition-opacity"
        >
          <div className="w-full h-full rounded-[30px] bg-[#06080f] overflow-hidden flex flex-col p-3.5 border border-white/5 relative">
            <div className="w-16 h-3.5 bg-black rounded-full mx-auto mb-3" />
            <div className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider mb-1.5">
              Meta Ads Analytics
            </div>
            <div className="flex-1 rounded-2xl bg-slate-900/80 p-3.5 flex flex-col justify-between border border-white/5">
              <div className="space-y-1.5">
                <span className="inline-block px-2 py-0.5 rounded-md text-[9px] bg-emerald-500/15 text-emerald-300 font-semibold">
                  Verified Metric
                </span>
                <div className="text-2xl font-extrabold text-white tabular-nums">6.8x ROAS</div>
                <div className="text-[11px] text-emerald-400 font-medium tabular-nums">
                  +240% Reach Growth
                </div>
              </div>
              <div className="space-y-2 pt-4">
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 w-3/4 rounded-full" />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 tabular-nums">
                  <span>Spend: ₹35,000</span>
                  <span>Rev: ₹2.38L</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Primary Central Smartphone Mockup */}
        <motion.div
          key="primary-phone"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[300px] sm:w-[330px] md:w-[348px] aspect-[9/18.5] rounded-[44px] p-3 bg-gradient-to-b from-slate-700/80 via-slate-900 to-black border border-white/20 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)] z-10 overflow-hidden"
        >
          {/* Dynamic Island */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-4.5 bg-black rounded-full z-30 flex items-center justify-between px-2.5">
            <div className="w-2 h-2 rounded-full bg-slate-900 border border-slate-700" />
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          </div>

          {/* Status Bar */}
          <div className="absolute top-2.5 left-7 right-7 flex items-center justify-between text-[10px] text-slate-400 font-medium z-30 select-none tabular-nums">
            <span>09:41</span>
            <div className="flex items-center space-x-1.5 text-[9px]">
              <span>5G</span>
              <div className="w-4 h-2 rounded-sm border border-slate-500 p-[1px] flex items-center">
                <div className="w-2.5 h-full bg-emerald-400 rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* Internal Screen Display */}
          <div className="w-full h-full rounded-[34px] bg-[#06080f] overflow-hidden flex flex-col relative z-20 pt-8 pb-3 px-3.5 border border-white/10 select-none">
            <AnimatePresence mode="wait">
              {/* Screen 1: 4K REEL & VIDEO EDITING */}
              {activeTab === 'reels' && (
                <motion.div
                  key="screen-reels"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="flex-1 flex flex-col justify-between relative rounded-2xl overflow-hidden bg-gradient-to-b from-slate-900 via-[#080c17] to-black p-3.5 border border-white/[0.06]"
                >
                  <div className="flex items-center justify-between z-10">
                    <span className="font-heading font-bold text-xs text-white tracking-wide flex items-center space-x-1.5">
                      <Play className="w-3 h-3 text-rose-400 fill-rose-400" />
                      <span>BNK REELS 4K</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
                      LIVE CUT
                    </span>
                  </div>

                  <div className="my-auto text-center space-y-2.5 relative">
                    <div className="w-14 h-14 rounded-full bg-rose-500/15 border border-rose-400/50 flex items-center justify-center mx-auto text-rose-400">
                      <Play className="w-6 h-6 fill-rose-400 ml-0.5" />
                    </div>
                    <div className="text-xs font-bold text-white">4K Dynamic Vertical Grade</div>
                    <p className="text-[11px] text-slate-400 max-w-[210px] mx-auto leading-snug">
                      Fast-paced sound sync, kinetic typography &amp; retention hooks
                    </p>

                    <div className="flex items-center justify-center space-x-1 h-8 pt-1">
                      {[40, 70, 35, 90, 60, 100, 45, 80, 50, 75, 35].map((h, i) => (
                        <motion.div
                          key={i}
                          animate={{ height: [`${Math.max(25, h - 25)}%`, `${h}%`, `${Math.max(25, h - 20)}%`] }}
                          transition={{ duration: 1.2 + (i % 3) * 0.2, repeat: Infinity, ease: 'easeInOut' }}
                          className="w-1 bg-gradient-to-t from-rose-500 to-cyan-400 rounded-full"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 z-10">
                    <div className="flex items-center justify-between text-[11px] text-slate-300 bg-white/[0.04] p-2.5 rounded-xl border border-white/[0.08] tabular-nums">
                      <div className="flex items-center space-x-1.5">
                        <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                        <span className="font-semibold">248.5K</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <MessageCircle className="w-3.5 h-3.5 text-cyan-400" />
                        <span>14.2K</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Share2 className="w-3.5 h-3.5 text-amber-400" />
                        <span>82.1K</span>
                      </div>
                    </div>

                    <div className="text-[10px] text-slate-400 flex items-center justify-between">
                      <span className="text-cyan-300 font-medium">@bnkdigital • Lucknow</span>
                      <span className="text-slate-400 font-mono">4K 60fps</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Screen 2: META ADS & ROAS */}
              {activeTab === 'ads' && (
                <motion.div
                  key="screen-ads"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="flex-1 flex flex-col justify-between relative rounded-2xl overflow-hidden bg-gradient-to-b from-slate-900 via-[#080c17] to-black p-3.5 border border-white/[0.06]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-xs text-white tracking-wide flex items-center space-x-1.5">
                      <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />
                      <span>META CAMPAIGN HQ</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 tabular-nums">
                      ROAS 6.8x
                    </span>
                  </div>

                  <div className="my-auto space-y-3">
                    <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] space-y-1">
                      <div className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider">
                        Verified Campaign ROAS
                      </div>
                      <div className="text-3xl font-extrabold text-white tabular-nums">
                        6.84x <span className="text-emerald-400 text-lg">Return</span>
                      </div>
                      <div className="text-[11px] text-emerald-400 font-medium flex items-center space-x-1 tabular-nums">
                        <TrendingUp className="w-3 h-3" />
                        <span>Spend ₹35K &rarr; Revenue ₹2.39L</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center tabular-nums">
                      <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <div className="text-[10px] text-slate-400">Cost Per Lead</div>
                        <div className="text-sm font-bold text-white mt-0.5">₹14.20</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <div className="text-[10px] text-slate-400">Impressions</div>
                        <div className="text-sm font-bold text-cyan-300 mt-0.5">1.48M</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-center">
                    <div className="text-[11px] text-cyan-300 font-semibold">
                      Targeted Lead Generation Funnel
                    </div>
                    <div className="text-[9px] text-slate-400">
                      Optimized for Conversion &amp; Retargeting
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Screen 3: POLITICAL MEDIA DESK */}
              {activeTab === 'political' && (
                <motion.div
                  key="screen-political"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="flex-1 flex flex-col justify-between relative rounded-2xl overflow-hidden bg-gradient-to-b from-slate-900 via-[#080c17] to-black p-3.5 border border-white/[0.06]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-xs text-white tracking-wide flex items-center space-x-1.5">
                      <Flame className="w-3.5 h-3.5 text-amber-400" />
                      <span>POLITICAL DESK</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      STRATEGY
                    </span>
                  </div>

                  <div className="my-auto space-y-2.5 text-center">
                    <div className="p-3.5 rounded-xl bg-white/[0.04] border border-amber-500/25 space-y-1.5">
                      <div className="text-[11px] text-amber-300 font-devanagari font-bold">
                        सोच डिजिटल... काम दमदार!
                      </div>
                      <div className="text-base font-extrabold text-white leading-tight">
                        Constituency Narrative Architecture
                      </div>
                      <p className="text-[10px] text-slate-400 leading-snug">
                        Speech cuts, rally broadcasts &amp; voter sentiment shaping
                      </p>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between text-[11px] tabular-nums">
                      <span className="text-slate-400">Sentiment Score</span>
                      <span className="text-emerald-400 font-bold">96.4% Positive</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between text-[11px] tabular-nums">
                      <span className="text-slate-400">Constituency Reach</span>
                      <span className="text-cyan-300 font-bold">5.2M Voters</span>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 text-center">
                    Led by Prabal Sinha • Political Comms Head
                  </div>
                </motion.div>
              )}

              {/* Screen 4: SOCIAL GROWTH */}
              {activeTab === 'social' && (
                <motion.div
                  key="screen-social"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="flex-1 flex flex-col justify-between relative rounded-2xl overflow-hidden bg-gradient-to-b from-slate-900 via-[#080c17] to-black p-3.5 border border-white/[0.06]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-xs text-white tracking-wide">
                      @bnkdigital
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 flex items-center space-x-1">
                      <CheckCircle2 className="w-2.5 h-2.5 text-cyan-400" />
                      <span>Verified</span>
                    </span>
                  </div>

                  <div className="my-auto space-y-3">
                    <div className="flex items-center justify-around text-center py-1 tabular-nums">
                      <div>
                        <div className="text-sm font-extrabold text-white">480+</div>
                        <div className="text-[9px] text-slate-400">Creatives</div>
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-cyan-300">125K</div>
                        <div className="text-[9px] text-slate-400">Followers</div>
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-emerald-400">8.4%</div>
                        <div className="text-[9px] text-slate-400">Engagement</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      {[1, 2, 3, 4, 5, 6].map((idx) => (
                        <div
                          key={idx}
                          className="aspect-square rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-[10px] font-medium text-slate-400 tabular-nums"
                        >
                          0{idx}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-[10px] text-slate-400 text-center">
                    Algorithm-Paced Scheduling &amp; Brand Curation
                  </div>
                </motion.div>
              )}

              {/* Screen 5: GRAPHIC & IDENTITY DESIGN */}
              {activeTab === 'graphics' && (
                <motion.div
                  key="screen-graphics"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="flex-1 flex flex-col justify-between relative rounded-2xl overflow-hidden bg-gradient-to-b from-slate-900 via-[#080c17] to-black p-3.5 border border-white/[0.06]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-xs text-white tracking-wide flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                      <span>BRAND SUITE</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-semibold bg-white/10 text-slate-200 border border-white/15">
                      VECTOR 4K
                    </span>
                  </div>

                  <div className="my-auto space-y-3 text-center">
                    <div className="aspect-[4/3] rounded-xl bg-white/[0.03] border border-dashed border-white/20 flex flex-col items-center justify-center p-3 relative overflow-hidden">
                      <div className="font-heading font-extrabold text-sm text-white tracking-tight">
                        BNK DIGITAL
                      </div>
                      <div className="text-[11px] text-amber-300 font-devanagari mt-0.5">
                        सोच डिजिटल... काम दमदार!
                      </div>
                      <span className="mt-2.5 px-2.5 py-0.5 rounded-md text-[9px] bg-white/10 text-slate-200">
                        Identity &amp; Typography
                      </span>
                    </div>

                    <div className="flex items-center justify-center space-x-2.5 pt-1">
                      <div className="w-4 h-4 rounded-full bg-cyan-400" />
                      <div className="w-4 h-4 rounded-full bg-amber-400" />
                      <div className="w-4 h-4 rounded-full bg-rose-500" />
                      <div className="w-4 h-4 rounded-full bg-slate-200" />
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-[10px] text-slate-400 text-center">
                    Visual Systems, Logo Blueprints &amp; Print Assets
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Home Indicator Bar */}
            <div className="w-24 h-1 bg-slate-700 rounded-full mx-auto mt-2.5" />
          </div>
        </motion.div>
      </div>

      {/* CTAs */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
        <button
          onClick={() => {
            playFuturisticClick();
            if (onOpenPosterModal) onOpenPosterModal();
          }}
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white border border-white/15 text-xs font-semibold transition-all duration-200"
        >
          <Award className="w-3.5 h-3.5 text-cyan-400" />
          <span>View Complete 8-Service Blueprint</span>
        </button>

        {onOpenConsultation && (
          <button
            onClick={() => {
              playFuturisticClick();
              onOpenConsultation();
            }}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-cyan-400/15 hover:bg-cyan-400/25 text-cyan-300 hover:text-white border border-cyan-400/35 text-xs font-semibold transition-all duration-200"
          >
            <span>Request Media Audit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
