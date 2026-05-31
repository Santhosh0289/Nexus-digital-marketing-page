import { motion } from 'framer-motion'
import { useScrollAnimation, staggerContainer, staggerItem, sectionVariants } from '../hooks/useScrollAnimation'
import { AlertCircle, TrendingDown, Clock, DollarSign, Search, BarChart2 } from 'lucide-react'

const pains = [
  {
    icon: TrendingDown,
    title: 'Ad Spend Bleeding Out',
    desc: 'You\'re pouring money into Meta & Google Ads but get zero clear ROI. Every month feels like gambling.',
  },
  {
    icon: Search,
    title: 'Invisible on Google',
    desc: 'Your competitors rank on page 1 while you\'re buried on page 5. Organic traffic is near zero.',
  },
  {
    icon: Clock,
    title: 'No Time to Do It Right',
    desc: 'You\'re a founder — you can\'t also be the marketer. DIY attempts cost you time AND money.',
  },
  {
    icon: DollarSign,
    title: 'Poor Conversion Rates',
    desc: 'Traffic comes but nobody buys. Leads are cold, unqualified, or just don\'t convert.',
  },
  {
    icon: AlertCircle,
    title: 'No Brand Identity',
    desc: 'Your brand looks like everyone else. No distinctive voice, no memorable visuals, no loyalty.',
  },
  {
    icon: BarChart2,
    title: 'Zero Data Clarity',
    desc: 'You don\'t know what\'s working. No dashboards. No attribution. Flying completely blind.',
  },
]

export default function PainPoints() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <motion.section
      id="pain"
      ref={ref}
      variants={sectionVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        background: 'var(--surface)',
      }}
    >
      <div className="container">
        {/* Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: 64 }}
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          <motion.div className="section-tag" variants={staggerItem}>
            The Problem
          </motion.div>
          <motion.h2
            className="display-md"
            variants={staggerItem}
            style={{ marginBottom: 16 }}
          >
            Your competitors are <span className="gradient-text">outspending you</span>.<br />
            Let's outthink them instead.
          </motion.h2>
          <motion.p
            className="body-lg" style={{ color: 'var(--text-muted)', maxWidth: 560, margin: '0 auto' }}
            variants={staggerItem}
          >
            We've heard these from 340+ businesses. You're not alone — and there's a proven way out.
          </motion.p>
        </motion.div>

        {/* Pain Cards */}
        <motion.div
          className="grid-3"
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          {pains.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={staggerItem}
              style={{
                padding: '28px 28px 32px',
                background: 'var(--white)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'default',
              }}
              whileHover={{ y: -6, boxShadow: '0 24px 64px rgba(0,0,0,0.09)', borderColor: 'rgba(255,77,28,0.25)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            >
              {/* Red corner accent */}
              <div style={{
                position: 'absolute', top: 0, right: 0,
                width: 60, height: 60,
                background: 'radial-gradient(circle at top right, rgba(255,77,28,0.08), transparent 70%)',
              }} />
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: 'rgba(255,77,28,0.08)',
                border: '1px solid rgba(255,77,28,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 18,
              }}>
                <Icon size={20} color="var(--accent)" />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, marginBottom: 10 }}>
                {title}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll CTA hint */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.75, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginTop: 56 }}
        >
          <p style={{ color: 'var(--text-soft)', fontSize: 14, marginBottom: 14 }}>
            Sound familiar? Here's how we fix all of this.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => document.querySelector('#solution')?.scrollIntoView({ behavior: 'smooth' })}
          >
            See Our Solution
          </button>
        </motion.div>
      </div>
    </motion.section>
  )
}
