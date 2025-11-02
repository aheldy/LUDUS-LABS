'use client';

import { HeroSection } from '@/components/sections/HeroSection';
import { ProblemSection } from '@/components/sections/ProblemSection';
import { SolutionSection } from '@/components/sections/SolutionSection';
import { TechnicalSection } from '@/components/sections/TechnicalSection';
import { TokenomicsSection } from '@/components/sections/TokenomicsSection';
import { GovernanceSection } from '@/components/sections/GovernanceSection';
import { LegalSection } from '@/components/sections/LegalSection';
import { CTASection } from '@/components/sections/CTASection';
import { ParticleBackground } from '@/components/ParticleBackground';

export default function Home() {
  return (
    <main className="relative">
      {/* Animated particle background */}
      <ParticleBackground />

      {/* All sections in scroll order */}
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <TechnicalSection />
      <TokenomicsSection />
      <GovernanceSection />
      <LegalSection />
      <CTASection />
    </main>
  );
}
