/**
 * LandingPage.jsx — Public home page at "/"
 *
 * Composed from focused section components:
 *  - PublicNavbar
 *  - HeroSection
 *  - AboutSection
 *  - FeaturesSection
 *  - HowItWorksSection
 *  - CapabilityFlowSection
 *  - CtaSection (includes Footer)
 */

import PublicNavbar        from '../components/PublicNavbar/PublicNavbar';
import HeroSection         from './landing/HeroSection';
import HomeAnnouncementsSection from './landing/HomeAnnouncementsSection';
import AboutSection        from './landing/AboutSection';
import FeaturesSection     from './landing/FeaturesSection';
import HowItWorksSection   from './landing/HowItWorksSection';
import CapabilityFlowSection from './landing/CapabilityFlowSection';
import CtaSection          from './landing/CtaSection';

function LandingPage() {
  return (
    <div>
      <PublicNavbar />
      <main id="main-content">
        <HeroSection />
        <HomeAnnouncementsSection />
        <AboutSection />
        <FeaturesSection />
        <HowItWorksSection />
        <CapabilityFlowSection />
        <CtaSection />
      </main>
    </div>
  );
}

export default LandingPage;
