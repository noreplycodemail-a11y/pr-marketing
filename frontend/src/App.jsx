import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Footer from './Layout/Footer'
import Header from './Layout/Header'
import MainRoute from './Routes/MainRoute'

const App = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        {/* Global Top Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 right-0 left-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-brand via-[#3B82F6] to-mint pointer-events-none"
        />

        <Header />

        <main id="main-content" className="flex-1">
          <MainRoute />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
