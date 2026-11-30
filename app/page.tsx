import { AboutSection } from './components/AboutSection';
import { AdultingSection } from './components/AdultingSection';
import { CoachingSection } from './components/CoachingSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FrenchSection } from './components/FrenchSection';
import { HeroSection } from './components/HeroSection';
import { InsightsSection } from './components/InsightsSection';
import { ParentsSection } from './components/ParentsSection';
import { ScrollMotionController } from './components/ScrollMotionController';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <ScrollMotionController />
      <SiteHeader />

      <main id="main">
        <HeroSection />
        <AdultingSection />
        <CoachingSection />
        <ParentsSection />
        <AboutSection />
        <TestimonialsSection />
        <FrenchSection />
        <InsightsSection />
        <FinalCtaSection />
      </main>

      <SiteFooter />
    </>
  );
}
