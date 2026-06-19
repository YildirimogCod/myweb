import ParticleField from '@/components/Background/ParticleField';
import NavBar from '@/components/Navigation/NavBar';
import HeroSection from '@/components/Hero/HeroSection';
import AboutSection from '@/components/About/AboutSection';
import SkillsSection from '@/components/Skills/SkillsSection';
import ProjectsSection from '@/components/Projects/ProjectsSection';
import GlowDivider from '@/components/shared/GlowDivider';
import '@/styles/globals.css';
import '@/styles/animations.css';
import '@/styles/typography.css';

export default function App() {
  return (
    <>
      <ParticleField />
      <NavBar />
      <main style={{ position: 'relative', zIndex: 10 }}>
        <HeroSection />
        <GlowDivider />
        <AboutSection />
        <GlowDivider />
        <SkillsSection />
        <GlowDivider />
        <ProjectsSection />
      </main>
    </>
  );
}
