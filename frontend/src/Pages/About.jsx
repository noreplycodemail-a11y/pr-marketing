import AboutHero from '../Components/AboutComponent/AboutHero'
import CulturePillarsBand from '../Components/AboutComponent/CulturePillarsBand'
import LeadershipCollectiveBand from '../Components/AboutComponent/LeadershipCollectiveBand'
import MilestoneTimelineBand from '../Components/AboutComponent/MilestoneTimelineBand'
import StudioDesksShowcase from '../Components/AboutComponent/StudioDesksShowcase'
import CtaSection from '../Components/HomeComponent/CtaSection'

const About = () => {
  return (
    <div className="relative overflow-x-clip bg-paper">
      <AboutHero />
      <CulturePillarsBand />
      <StudioDesksShowcase />
      <LeadershipCollectiveBand />
      <MilestoneTimelineBand />
      <CtaSection />
    </div>
  )
}

export default About
