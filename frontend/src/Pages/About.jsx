import AboutHero from '../Components/AboutComponent/AboutHero'
import CulturePillarsBand from '../Components/AboutComponent/CulturePillarsBand'
import StudioDesksShowcase from '../Components/AboutComponent/StudioDesksShowcase'
import CtaSection from '../Components/HomeComponent/CtaSection'

const About = () => {
  return (
    <div className="relative overflow-x-clip bg-paper">
      <AboutHero />
      <CulturePillarsBand />
      <StudioDesksShowcase />
      <CtaSection />
    </div>
  )
}

export default About
