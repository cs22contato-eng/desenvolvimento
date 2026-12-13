import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CasesAndProcessSection } from './components/CasesAndProcessSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ManagementSection } from './components/ManagementSection';
import { Navbar } from './components/Navbar';
import { PlansAndPricingSection } from './components/PlansAndPricingSection';
import { ProjectBriefingSection } from './components/ProjectBriefingSection';
import { SolutionsSection } from './components/SolutionsSection';

export default function App() {
  const [selectedOfferingId, setSelectedOfferingId] = useState<string | null>(null);

  const handleSelectOffering = (offeringId: string) => {
    setSelectedOfferingId(offeringId);
    const target = document.getElementById('contato');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5F6F7] text-[#292B2D]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <SolutionsSection onSelectOffering={handleSelectOffering} />
          <ManagementSection onSelectOffering={handleSelectOffering} />
          <PlansAndPricingSection onSelectOffering={handleSelectOffering} />
          <CasesAndProcessSection />
          <ProjectBriefingSection selectedOfferingId={selectedOfferingId} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
