import { useState } from 'react'
import CampaignsSection from '../Components/HomeComponent/CampaignsSection'
import CapabilitiesSection from '../Components/HomeComponent/CapabilitiesSection'
import ClientVoicesSection from '../Components/HomeComponent/ClientVoicesSection'
import CtaSection from '../Components/HomeComponent/CtaSection'
import EngagementFaqSection from '../Components/HomeComponent/EngagementFaqSection'
import HeroSection from '../Components/HomeComponent/HeroSection'
import MethodologySection from '../Components/HomeComponent/MethodologySection'
import PressAndImpactSection from '../Components/HomeComponent/PressAndImpactSection'
import StudioFootprintSection from '../Components/HomeComponent/StudioFootprintSection'
import { useScrollReveal } from '../hooks/useScrollReveal'

const Home = () => {
  const [activeSector, setActiveSector] = useState('All')

  useScrollReveal(activeSector)

  return (
    <div className="relative">
      {/* 1. Sticky Full-Bleed IT & Tech Studio Reel Hero */}
      <HeroSection />

      {/* 2. Solid Overlapping Content Flow with Distinct Section Layouts & Scroll Motion */}
      <div
        data-hero-overlap="true"
        className="relative z-20 overflow-x-clip bg-paper shadow-[0_-24px_60px_-15px_rgba(23,40,38,0.42)]"
      >
        <CapabilitiesSection />
        <CampaignsSection
          activeSector={activeSector}
          onSectorChange={setActiveSector}
        />
        <PressAndImpactSection />
        <MethodologySection />
        <ClientVoicesSection />
        <StudioFootprintSection />
        <EngagementFaqSection />
        <CtaSection />
      </div>
    </div>
  )
}

export default Home
