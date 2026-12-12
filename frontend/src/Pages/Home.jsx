import CampaignsSection from '../Components/HomeComponent/CampaignsSection'
import CapabilitiesSection from '../Components/HomeComponent/CapabilitiesSection'
import ClientVoicesSection from '../Components/HomeComponent/ClientVoicesSection'
import ConnectCardsSection from '../Components/HomeComponent/ConnectCardsSection'
import CtaSection from '../Components/HomeComponent/CtaSection'
import EngagementFaqSection from '../Components/HomeComponent/EngagementFaqSection'
import HeroSection from '../Components/HomeComponent/HeroSection'
import MethodologySection from '../Components/HomeComponent/MethodologySection'
import PressAndImpactSection from '../Components/HomeComponent/PressAndImpactSection'
import StickyStackLayer from '../Components/HomeComponent/StickyStackLayer'
import StudioFootprintSection from '../Components/HomeComponent/StudioFootprintSection'
import WhatDefinesUsSection from '../Components/HomeComponent/WhatDefinesUsSection'
import { useScrollReveal } from '../hooks/useScrollReveal'

const Home = () => {
  useScrollReveal()

  return (
    <div className="relative">
      {/* 1. Sticky Full-Bleed Typographic Hero */}
      <HeroSection />

      {/* 2. Stacked Sticky Overlap Deck: Each Section Slides Smoothly Over the Previous One */}
      <div
        data-hero-overlap="true"
        className="relative z-20 overflow-x-clip bg-paper shadow-[0_-24px_60px_-15px_rgba(11,25,54,0.42)]"
      >
        <StickyStackLayer zIndex={10} topShadow={false}>
          <CapabilitiesSection />
        </StickyStackLayer>

        <StickyStackLayer zIndex={20}>
          <WhatDefinesUsSection />
        </StickyStackLayer>

        <StickyStackLayer zIndex={30}>
          <CampaignsSection />
        </StickyStackLayer>

        <StickyStackLayer zIndex={40}>
          <PressAndImpactSection />
        </StickyStackLayer>

        <StickyStackLayer zIndex={50}>
          <ConnectCardsSection />
        </StickyStackLayer>

        <StickyStackLayer zIndex={60}>
          <MethodologySection />
        </StickyStackLayer>

        <StickyStackLayer zIndex={70}>
          <ClientVoicesSection />
        </StickyStackLayer>

        <StickyStackLayer zIndex={80}>
          <StudioFootprintSection />
        </StickyStackLayer>

        <StickyStackLayer zIndex={90}>
          <EngagementFaqSection />
        </StickyStackLayer>

        <div className="relative z-[100] shadow-[0_-24px_60px_-18px_rgba(11,25,54,0.34)]">
          <CtaSection />
        </div>
      </div>
    </div>
  )
}

export default Home
