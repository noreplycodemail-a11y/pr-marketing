import CampaignsSection from '../Components/HomeComponent/CampaignsSection'
import CapabilitiesSection from '../Components/HomeComponent/CapabilitiesSection'
import ClientVoicesSection from '../Components/HomeComponent/ClientVoicesSection'
import ConnectCardsSection from '../Components/HomeComponent/ConnectCardsSection'
import CtaSection from '../Components/HomeComponent/CtaSection'
import EngagementFaqSection from '../Components/HomeComponent/EngagementFaqSection'
import HeroSection from '../Components/HomeComponent/HeroSection'
import MethodologySection from '../Components/HomeComponent/MethodologySection'
import PressAndImpactSection from '../Components/HomeComponent/PressAndImpactSection'
import StudioFootprintSection from '../Components/HomeComponent/StudioFootprintSection'
import StickyStackLayer from '../Components/HomeComponent/StickyStackLayer'
import WhatDefinesUsSection from '../Components/HomeComponent/WhatDefinesUsSection'
import { useScrollReveal } from '../hooks/useScrollReveal'

const Home = () => {
  useScrollReveal()

  return (
    <div className="relative">
      {/* 1. Sticky Full-Bleed Typographic Hero */}
      <HeroSection />

      {/* 2. Solid Overlapping Content Flow with Distinct Section Layouts & Scroll Motion */}
      <div
        data-hero-overlap="true"
        className="relative z-20 overflow-x-clip bg-paper shadow-[0_-24px_60px_-15px_rgba(23,40,38,0.42)]"
      >
        <CapabilitiesSection />
        <WhatDefinesUsSection />

        {/* Sticky Campaigns Stage Covered by Press & Impact on Scroll */}
        <div className="relative">
          <StickyStackLayer zIndex={10} topShadow={false}>
            <CampaignsSection />
          </StickyStackLayer>

          <div className="relative z-20 bg-paper shadow-[0_-24px_60px_-15px_rgba(23,40,38,0.42)]">
            <PressAndImpactSection />
          </div>
        </div>

        <ConnectCardsSection />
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
