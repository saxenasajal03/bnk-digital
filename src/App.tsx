import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { ThreeCosmosCanvas } from './components/ThreeCosmosCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesGrid } from './components/ServicesGrid';
import { LeadershipSection } from './components/LeadershipSection';
import { Footer } from './components/Footer';
import { ImageModal } from './components/ImageModal';
import { AIAssistant } from './components/AIAssistant';
import { ROICalculator } from './components/ROICalculator';
import { CosmicCursor } from './components/CosmicCursor';
import { playFuturisticClick } from './utils/sound';
import { getAssetPath } from './utils/assets';

export function App() {
  const [, setSelectedServiceForForm] = useState<string>('Social Media Management');
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    imageSrc: string;
    title: string;
    description?: string;
  }>({
    isOpen: false,
    imageSrc: '',
    title: '',
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleOpenPosterModal = () => {
    playFuturisticClick();
    setModalConfig({
      isOpen: true,
      imageSrc: getAssetPath('assets/services_poster.jpg'),
      title: '8 Powerful Digital Services — Official Blueprint',
      description: 'Comprehensive overview of all 8 core services delivered by BNK Digital.',
    });
  };

  const handleOpenConsultation = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#06080f] text-slate-100 selection:bg-cyan-500/30 selection:text-white">
        {/* Motion Scroll Progress Hairline */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-sky-400 to-amber-400 origin-left z-[60] pointer-events-none"
          style={{ scaleX }}
        />

        {/* Dynamic Cosmic Antigravity Cursor Trail (Desktop) */}
        <CosmicCursor />

      {/* 3D Cosmos Interactive Background Canvas (Fixed) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ThreeCosmosCanvas />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Navigation Bar */}
        <Navbar 
          onOpenConsultation={handleOpenConsultation} 
          onOpenCalculator={() => setIsCalculatorOpen(true)}
        />

        {/* Main Content Sections */}
        <main>
          {/* Panel 1: Hero Section & Baba Neeb Karori Heritage Card */}
          <Hero
            onOpenConsultation={handleOpenConsultation}
            onOpenPosterModal={handleOpenPosterModal}
          />

          {/* Panel 2: The 8 Powerful Digital Services (2-Column Glowing Neon Grid) */}
          <ServicesGrid
            onSelectServiceForContact={(svc) => setSelectedServiceForForm(svc)}
            onOpenPosterModal={handleOpenPosterModal}
          />

          {/* Panel 3: Meet Our Leadership Team with Real Photos & Digital Family */}
          <LeadershipSection />
        </main>

        {/* Panel 3 Bottom: Footer with Neon Line, Lucknow HQ, Quick Links, and Lead Form */}
        <Footer />

      </div>

      {/* Interactive AI Assistant Widget to Reply (Bottom-Right) */}
      <AIAssistant />

      {/* Interactive Growth & ROI Calculator Modal */}
      <ROICalculator
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />

      {/* High-Resolution Asset Modal Viewer */}
      <ImageModal
        isOpen={modalConfig.isOpen}
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
        imageSrc={modalConfig.imageSrc}
        title={modalConfig.title}
        description={modalConfig.description}
      />
      </div>
    </MotionConfig>
  );
}

export default App;
