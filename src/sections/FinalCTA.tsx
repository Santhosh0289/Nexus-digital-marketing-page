import { motion } from 'framer-motion'
import { useScrollAnimation, sectionVariants, staggerContainer, staggerItem } from '../hooks/useScrollAnimation'
import { ArrowRight, Flame } from 'lucide-react'

export default function FinalCTA() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <motion.section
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
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{
            background: 'var(--ink)',
            borderRadius: 'clamp(24px, 4vw, 48px)',
            padding: 'clamp(48px, 8vw, 100px)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* BG layers */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }} />
          <div style={{
            position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
            width: '70%', height: '60%',
            background: 'radial-gradient(ellipse, rgba(255,77,28,0.22) 0%, transparent 65%)',
            pointerEvents: 'none',
          }} />

          {/* Floating fire orbs */}
          {[
            { left: '8%', top: '20%', size: 60 },
            { right: '8%', bottom: '20%', size: 48 },
            { left: '50%', top: '10%', size: 32 },
          ].map((pos, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute', ...pos,
                width: pos.size, height: pos.size, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,77,28,0.4), transparent)',
                pointerEvents: 'none',
              }}
            />
          ))}

          <div style={{ position: 'relative', zIndex: 1 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(255,77,28,0.15)', border: '1px solid rgba(255,77,28,0.3)',
                borderRadius: 999, padding: '6px 18px', marginBottom: 32,
                fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700,
                color: 'var(--accent)', letterSpacing: '0.08em', textTransform: 'uppercase',
              }}
            >
              <Flame size={15} /> Limited Slots Open — June 2026
            </motion.div>

            <motion.h2
              className="display-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 }}
              style={{ color: 'var(--white)', marginBottom: 20 }}
            >
              Stop watching competitors<br />
              <span className="gradient-text">steal your customers.</span>
            </motion.h2>

            <motion.p
              className="body-lg"
              initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 540, margin: '0 auto 48px' }}
            >
              We only take 6 new clients per month to ensure white-glove execution. Secure your slot with a free 30-minute growth audit today.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}
            >
              <motion.button
                className="btn btn-primary btn-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ animation: 'pulse-glow 2.5s infinite' }}
              >
                Claim Your Free Audit <ArrowRight size={18} />
              </motion.button>
              <button
                className="btn btn-ghost-white"
                onClick={() => document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Pricing Plans
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              style={{ marginTop: 28, fontSize: 13, color: 'rgba(255,255,255,0.3)' }}
            >
              No credit card. No contract. Just results.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
