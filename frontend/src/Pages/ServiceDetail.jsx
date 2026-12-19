import { useParams } from 'react-router-dom'
import CtaSection from '../Components/HomeComponent/CtaSection'
import ServiceDetailView from '../Components/ServicesComponent/ServiceDetailView'

const ServiceDetail = () => {
  const { slug } = useParams()

  return (
    <div className="relative overflow-x-clip bg-paper">
      <ServiceDetailView slug={slug} />
      <CtaSection />
    </div>
  )
}

export default ServiceDetail
