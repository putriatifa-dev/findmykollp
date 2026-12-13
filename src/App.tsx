import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AuthModal, type ModalMode } from './components/AuthModal';
import { CtaSection, Footer } from './components/CtaFooter';
import { DiscoverKolSection } from './components/DiscoverKolSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { PlatformStrip } from './components/PlatformStrip';

export default function App() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <div className="min-h-screen bg-[#F7F8F2] text-[#22393C]">
      <Navbar />

      <main>
        <HeroSection />
        <PlatformStrip />
        <FeaturesSection />
        <DiscoverKolSection />
        <HowItWorksSection />
        <AboutSection />
        <CtaSection />
      </main>

      <Footer onOpenContact={() => setModalMode('contact')} />

      <AuthModal
        mode={modalMode}
        onClose={() => setModalMode(null)}
        onSwitchMode={(nextMode) => setModalMode(nextMode)}
      />
    </div>
  );
}
