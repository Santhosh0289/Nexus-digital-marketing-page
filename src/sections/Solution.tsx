import { motion } from 'framer-motion'
import { useScrollAnimation, fadeInLeft, fadeInRight, staggerContainer, staggerItem } from '../hooks/useScrollAnimation'
import { CheckCircle2, Target, Layers, LineChart } from 'lucide-react'

const pillars = [
  {
    icon: Target,
    title: 'Precision Targeting',
    desc: 'We identify your exact buyer persona and build funnels that attract only high-intent, ready-to-buy traffic.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Execution',
    desc: 'Strategy, creative, copy, ads, SEO, analytics — one integrated team, zero agency-hopping.',
  },
  {
    icon: LineChart,
    title: 'Compounding Results',
    desc: 'Our systems get smarter over time. Month 3 outperforms Month 1 by 3x on the same budget.',
  },
]

const outcomes = [
  'Rank on Google Page 1 within 90 days',
  'Cut ad wastage by 60% in 30 days',
  'Scale revenue predictably month-on-month',
  'Build a brand that commands premium pricing',
  'Get weekly performance reports with clear attribution',
  'Full IP ownership — no lock-in contracts',
]

export default function Solution() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      id="solution"
      ref={ref}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        background: 'var(--ink)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', bottom: '-10%', left: '50%', transform: 'translateX(-50%)',
        width: '70vw', height: '50vh',
        background: 'radial-gradient(ellipse, rgba(255,77,28,0.12) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 80,
          alignItems: 'center',
        }}>
          {/* Left — text */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
          >
            <motion.div
              className="section-tag section-tag-dark"
              variants={staggerItem}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
            >
              Our Approach
            </motion.div>
            <motion.h2
              className="display-md"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ color: 'var(--white)', marginBottom: 20 }}
            >
              A growth system built
              <br />
              <span className="gradient-text">around your numbers</span>
            </motion.h2>
            <motion.p
              className="body-md"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25, duration: 0.6 }}
              style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 40 }}
            >
              We don't sell packages. We engineer custom growth machines aligned to your revenue targets, margin requirements, and market opportunity.
            </motion.p>

            {/* Pillars */}
            <motion.div
              style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
              variants={staggerContainer}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
            >
              {pillars.map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  variants={staggerItem}
                  style={{ display: 'flex', gap: 18 }}
                >
                  <div style={{
                    flexShrink: 0, width: 44, height: 44, borderRadius: 12,
                    background: 'rgba(255,77,28,0.12)',
                    border: '1px solid rgba(255,77,28,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={20} color="var(--accent)" />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--white)', marginBottom: 6 }}>
                      {title}
                    </h3>
                    <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>{desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — outcome checklist card */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 'var(--radius-xl)',
              padding: '40px 36px',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,77,28,0.1)', border: '1px solid rgba(255,77,28,0.25)',
              borderRadius: 999, padding: '5px 14px',
              fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700,
              color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase',
              marginBottom: 28,
            }}>
              What You Get
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--white)', marginBottom: 28 }}>
              Guaranteed outcomes<br />within 90 days
            </h3>
            <motion.div
              style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
              variants={staggerContainer}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
            >
              {outcomes.map((item, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}
                >
                  <CheckCircle2 size={18} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>{item}</span>
                </motion.div>
              ))}
            </motion.div>
            <div style={{
              marginTop: 36, padding: '20px', borderRadius: 'var(--radius-md)',
              background: 'rgba(255,77,28,0.08)', border: '1px solid rgba(255,77,28,0.2)',
            }}>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 4 }}>Average client result</p>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: 'var(--white)' }}>
                12.4x ROI <span style={{ fontSize: 16, color: 'var(--accent)', fontWeight: 600 }}>in 6 months</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
