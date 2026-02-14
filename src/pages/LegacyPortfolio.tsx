import { useEffect } from 'react';
import LegacyNav from '@/components/legacy/LegacyNav';
import HeroSection from '@/components/legacy/HeroSection';
import AboutSection from '@/components/legacy/AboutSection';
import ExperienceSection from '@/components/legacy/ExperienceSection';
import ProjectsSection from '@/components/legacy/ProjectsSection';
import SkillsSection from '@/components/legacy/SkillsSection';
import CommunitySection from '@/components/legacy/CommunitySection';
import ContactSection from '@/components/legacy/ContactSection';
import { useTheme } from '@/hooks/useTheme';

export default function LegacyPortfolio() {
  // Ensure theme hook is initialized
  useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <LegacyNav />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <CommunitySection />
        <ContactSection />
      </main>
    </div>
  );
}
