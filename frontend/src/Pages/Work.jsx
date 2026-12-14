import CtaSection from '../Components/HomeComponent/CtaSection'
import CaseArchiveGrid from '../Components/WorkComponent/CaseArchiveGrid'
import SpotlightMetricsStrip from '../Components/WorkComponent/SpotlightMetricsStrip'
import WorkHero from '../Components/WorkComponent/WorkHero'

const Work = () => {
  return (
    <div className="relative overflow-x-clip bg-paper">
      <WorkHero />
      <CaseArchiveGrid />
      <SpotlightMetricsStrip />
      <CtaSection />
    </div>
  )
}

export default Work
