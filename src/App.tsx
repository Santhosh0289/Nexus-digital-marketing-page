import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import PainPoints from './sections/PainPoints'
import Solution from './sections/Solution'
import Services from './sections/Services'
import Pricing from './sections/Pricing'
import CompareTable from './sections/CompareTable'
import Trust from './sections/Trust'
import Contact from './sections/Contact'
import FinalCTA from './sections/FinalCTA'
import Footer from './sections/Footer'

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: 'linear-gradient(90deg, var(--accent), var(--gold))',
        transformOrigin: '0%',
        scaleX,
        zIndex: 2000,
        boxShadow: '0 0 12px rgba(255,77,28,0.6)',
      }}
    />
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <ScrollProgressBar />
      <AnimatePresence>
        {loaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Navbar />
            <main>
              <Hero />
              <PainPoints />
              <Solution />
              <Services />
              <Pricing />
              <CompareTable />
              <Trust />
              <Contact />
              <FinalCTA />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
