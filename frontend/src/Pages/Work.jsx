import CtaSection from '../Components/HomeComponent/CtaSection'
import StickyStackLayer from '../Components/HomeComponent/StickyStackLayer'
import CampaignBreakdownBand from '../Components/WorkComponent/CampaignBreakdownBand'
import CaseArchiveGrid from '../Components/WorkComponent/CaseArchiveGrid'
import PressAwardsBand from '../Components/WorkComponent/PressAwardsBand'
import SpotlightMetricsStrip from '../Components/WorkComponent/SpotlightMetricsStrip'
import WorkHero from '../Components/WorkComponent/WorkHero'

const Work = () => {
  return (
    <div className="relative bg-paper">
      {/* 1. Full-Bleed Sticky Interactive Campaign Stage */}
      <WorkHero />

      {/* 2. Stacked Overlap Deck */}
      <div
        data-hero-overlap="true"
        className="relative z-20 overflow-x-clip bg-paper shadow-[0_-24px_60px_-15px_rgba(11,25,54,0.42)]"
      >
        <StickyStackLayer zIndex={10} topShadow={false}>
          <CampaignBreakdownBand />
        </StickyStackLayer>

        <StickyStackLayer zIndex={20}>
          <SpotlightMetricsStrip />
        </StickyStackLayer>

        <StickyStackLayer zIndex={30}>
          <CaseArchiveGrid />
        </StickyStackLayer>

        <StickyStackLayer zIndex={40}>
          <PressAwardsBand />
        </StickyStackLayer>

        <div className="relative z-[100] shadow-[0_-24px_60px_-18px_rgba(11,25,54,0.34)]">
          <CtaSection />
        </div>
      </div>
    </div>
  )
}

export default Work
