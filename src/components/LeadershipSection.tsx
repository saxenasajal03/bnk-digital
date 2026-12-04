import React from 'react';
import { motion } from 'framer-motion';
import { Users, Crown } from 'lucide-react';
import { getAssetPath } from '../utils/assets';

interface TeamMember {
  name: string;
  role: string;
  department: string;
  image: string;
  neonBorder: string;
  tag: string;
}

export const LeadershipSection: React.FC = () => {
  // 1. Leadership (4 Leaders)
  const leadership: TeamMember[] = [
    {
      name: 'Sparsh Sinha',
      role: 'Director & Chairman',
      department: 'Visionary Strategy & Agency Governance',
      image: getAssetPath('assets/team/sparsh_sinha.jpg'),
      neonBorder: 'border-pink-500 shadow-[0_0_25px_rgba(255,0,128,0.45)]',
      tag: 'Director & Chairman',
    },
    {
      name: 'Sajal Saxena',
      role: 'Chief Management Head',
      department: 'Executive Operations & High-ROAS Growth',
      image: getAssetPath('assets/team/sajal_saxena.jpg'),
      neonBorder: 'border-cyan-400 shadow-[0_0_25px_rgba(0,242,254,0.45)]',
      tag: 'Chief Management Head',
    },
    {
      name: 'Prabal Sinha',
      role: 'Political Communications Head',
      department: 'Political Strategy, Public Narrative & Strategic Communications',
      image: getAssetPath('assets/team/prabal_sinha.jpg'),
      neonBorder: 'border-purple-500 shadow-[0_0_25px_rgba(168,85,247,0.45)]',
      tag: 'Political Communications Head',
    },
    {
      name: 'Aakash Kaushik',
      role: 'Chief Advisor',
      department: 'Strategic Counsel & Macro Narrative',
      image: getAssetPath('assets/team/aakash_kaushik.jpg'),
      neonBorder: 'border-amber-400 shadow-[0_0_25px_rgba(245,166,35,0.45)]',
      tag: 'Chief Advisor',
    },
    {
      name: 'Kshitiz Narayan',
      role: 'Talent Acquisition Head',
      department: 'Human Capital & Creative Talent Curation',
      image: getAssetPath('assets/team/kshitiz_narayan.jpg'),
      neonBorder: 'border-cyan-400 shadow-[0_0_25px_rgba(0,242,254,0.45)]',
      tag: 'Talent Acquisition Head',
    },
  ];

  // 2. Core Team (3 Members)
  const coreTeam: TeamMember[] = [
    {
      name: 'Antra Thakur',
      role: 'Digital Marketing Intern',
      department: 'Growth Campaigns, Social Reach & Audience Engagement',
      image: getAssetPath('assets/team/antra_thakur.jpg'),
      neonBorder: 'border-cyan-400 shadow-[0_0_25px_rgba(0,242,254,0.45)]',
      tag: 'Digital Marketing Intern',
    },
    {
      name: 'Kavyansh Daksh',
      role: 'Video Editing Intern',
      department: 'Viral Reels, Shorts, Motion Graphics & Visual Pacing',
      image: getAssetPath('assets/team/kavyansh_daksh.jpg'),
      neonBorder: 'border-pink-500 shadow-[0_0_25px_rgba(255,0,128,0.45)]',
      tag: 'Video Editing Intern',
    },
    {
      name: 'Tista Maity',
      role: 'Video Editing Intern',
      department: 'Dynamic Sound Design, Color Grading & Cinema Cuts',
      image: getAssetPath('assets/team/tista_maity.jpg'),
      neonBorder: 'border-amber-400 shadow-[0_0_25px_rgba(245,166,35,0.45)]',
      tag: 'Video Editing Intern',
    },
  ];

  // All 7 members for "Our Digital Family"
  const allMembers = [
    ...leadership,
    ...coreTeam,
  ];

  return (
    <section id="leadership" className="relative py-24 sm:py-32 bg-[#06080f] overflow-hidden border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ============================================================== */}
        {/* SECTION 1: LEADERSHIP TEAM */}
        {/* ============================================================== */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-cyan-300 text-xs font-medium tracking-wide mb-3">
            <Crown className="w-3.5 h-3.5" />
            <span>Executive Command</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-[-0.025em]">
            Meet Our Leadership Team
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
            Visionary leaders steering digital transformation and ethical growth from Lucknow to global horizons.
          </p>
        </div>

        {/* 5 Leadership Cards in a responsive 5-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-24">
          {leadership.map((leader, idx) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="flex flex-col items-center text-center group"
            >
              {/* Portrait Frame with refined hairline border */}
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 group-hover:border-cyan-400/50 bg-[#0b101d] mb-4 transition-colors duration-300 shadow-xl">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover object-top filter brightness-95 group-hover:brightness-105 group-hover:scale-[1.03] transition-all duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-75 group-hover:opacity-50 transition-opacity" />

                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-block px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-black/80 backdrop-blur-md text-slate-100 border border-white/15">
                    {leader.tag}
                  </span>
                </div>
              </div>

              <h3 className="font-heading font-bold text-base sm:text-lg text-white group-hover:text-cyan-300 transition-colors">
                {leader.name}
              </h3>
              <p className="text-xs text-cyan-400 font-medium mt-0.5">
                {leader.role}
              </p>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-snug px-1">
                {leader.department}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ============================================================== */}
        {/* SECTION 2: CORE TEAM */}
        {/* ============================================================== */}
        <div className="text-center max-w-2xl mx-auto mb-14 pt-12 border-t border-white/[0.08]">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-amber-300 text-xs font-medium tracking-wide mb-3">
            <Users className="w-3.5 h-3.5" />
            <span>Creative Execution Foundry</span>
          </div>

          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Core Team
          </h2>
          <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
            High-energy specialists delivering daily creative impact, short-form viral cuts, and targeted marketing campaigns.
          </p>
        </div>

        {/* 3 Core Team Cards in a responsive row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto mb-24">
          {coreTeam.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 group-hover:border-amber-400/50 bg-[#0b101d] mb-4 transition-colors duration-300 shadow-xl">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top filter brightness-95 group-hover:brightness-105 group-hover:scale-[1.03] transition-all duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-75 group-hover:opacity-50 transition-opacity" />

                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-block px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-black/80 backdrop-blur-md text-slate-100 border border-white/15">
                    {member.tag}
                  </span>
                </div>
              </div>

              <h3 className="font-heading font-bold text-base sm:text-lg text-white group-hover:text-amber-300 transition-colors">
                {member.name}
              </h3>
              <p className="text-xs text-amber-400 font-medium mt-0.5">
                {member.role}
              </p>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-snug px-1">
                {member.department}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ============================================================== */}
        {/* SECTION 3: OUR DIGITAL FAMILY */}
        {/* ============================================================== */}
        <div className="text-center pt-12 border-t border-white/[0.08]">
          <div className="text-xs text-amber-300/90 font-devanagari mb-2">
            ॥ जय बाबा नीब करोरी ॥
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-8">
            Our Digital Family
          </h2>

          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8">
            {allMembers.map((member) => (
              <div key={member.name} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full p-0.5 border border-white/20 group-hover:border-cyan-400/70 mb-2 transition-all duration-300 group-hover:scale-105 bg-[#0b101d]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover object-top"
                  />
                </div>
                <span className="font-heading font-semibold text-xs sm:text-sm text-slate-200 group-hover:text-cyan-300 transition-colors">
                  {member.name}
                </span>
                <span className="text-[10px] text-slate-400 max-w-[125px] truncate">
                  {member.role}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
