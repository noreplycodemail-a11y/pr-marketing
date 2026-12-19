import CtaSection from '../Components/HomeComponent/CtaSection'
import DisciplineShowcase from '../Components/ServicesComponent/DisciplineShowcase'
import ServicesHero from '../Components/ServicesComponent/ServicesHero'
import ServicesWingsGrid from '../Components/ServicesComponent/ServicesWingsGrid'
import SprintTimelineBand from '../Components/ServicesComponent/SprintTimelineBand'

const Services = () => {
  return (
    <div className="relative overflow-x-clip bg-paper">
      <ServicesHero />
      <ServicesWingsGrid />
      <DisciplineShowcase />
      <SprintTimelineBand />
      <CtaSection />
    </div>
  )
}

export default Services
