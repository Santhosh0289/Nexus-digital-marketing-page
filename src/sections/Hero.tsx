import { motion } from 'framer-motion'
import { ArrowRight, Play, TrendingUp, Users, Award } from 'lucide-react'

const stats = [
  { icon: TrendingUp, value: '12.4x', label: 'Avg. ROI Delivered' },
  { icon: Users, value: '340+', label: 'Brands Scaled' },
  { icon: Award, value: '₹280Cr+', label: 'Revenue Generated' },
]

const floatVariant = {
  initial: { y: 20, opacity: 0 },
  animate: (i: number) => ({
    y: 0, opacity: 1,
    transition: { delay: 0.2 + i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }),
}

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        background: 'var(--ink)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 100,
        paddingBottom: 80,
      }}
    >
      {/* Background Grid */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Radial Glow */}
      <div style={{
        position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
        width: '80vw', height: '60vh',
        background: 'radial-gradient(ellipse, rgba(255,77,28,0.18) 0%, transparent 65%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* 3D-inspired Orb */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', right: '-5%', top: '10%',
          width: 'clamp(300px, 40vw, 600px)',
          height: 'clamp(300px, 40vw, 600px)',
          borderRadius: '50%',
          border: '1px solid rgba(255,77,28,0.15)',
          zIndex: 0,
        }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', right: '5%', top: '20%',
          width: 'clamp(200px, 28vw, 420px)',
          height: 'clamp(200px, 28vw, 420px)',
          borderRadius: '50%',
          border: '1px solid rgba(245,166,35,0.15)',
          zIndex: 0,
        }}
      />

      {/* Floating accent squares */}
      {[
        { top: '20%', right: '18%', size: 80, delay: 0 },
        { top: '55%', right: '12%', size: 48, delay: 1 },
        { top: '35%', right: '32%', size: 32, delay: 0.5 },
      ].map((s, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -14, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: s.top, right: s.right,
            width: s.size, height: s.size,
            borderRadius: s.size * 0.2,
            background: i === 0
              ? 'linear-gradient(135deg, var(--accent), var(--gold))'
              : i === 1
              ? 'rgba(255,255,255,0.06)'
              : 'rgba(0,212,255,0.12)',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            zIndex: 1,
          }}
        />
      ))}

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: 800 }}>
          {/* Tag */}
          <motion.div
            custom={0} variants={floatVariant} initial="initial" animate="animate"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 16px', marginBottom: 28,
              background: 'rgba(255,77,28,0.12)',
              border: '1px solid rgba(255,77,28,0.3)',
              borderRadius: 999,
              color: 'var(--accent)',
              fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700,
              letterSpacing: '0.1em', textTransform: 'uppercase',
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', animation: 'pulse-glow 2s infinite' }} />
            India's #1 Performance Marketing Agency
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1} variants={floatVariant} initial="initial" animate="animate"
            className="display-xl"
            style={{ color: 'var(--white)', marginBottom: 24 }}
          >
            We Don't Run Ads.
            <br />
            <span className="gradient-text">We Engineer</span>
            <br />
            Growth Systems.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            custom={2} variants={floatVariant} initial="initial" animate="animate"
            className="body-lg"
            style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 560, marginBottom: 40 }}
          >
            From zero to market leader — NEXUS builds data-driven digital marketing engines that compound returns, dominate search, and convert browsers into buyers.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={3} variants={floatVariant} initial="initial" animate="animate"
            style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 64 }}
          >
            <button
              className="btn btn-primary btn-lg"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get Free Growth Audit <ArrowRight size={18} />
            </button>
            <button
              className="btn btn-ghost-white"
              onClick={() => document.querySelector('#trust')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Play size={16} fill="white" /> See Our Results
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            custom={4} variants={floatVariant} initial="initial" animate="animate"
            style={{
              display: 'flex', gap: 40, flexWrap: 'wrap',
              paddingTop: 32,
              borderTop: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: 'rgba(255,77,28,0.12)',
                  border: '1px solid rgba(255,77,28,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={18} color="var(--accent)" />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: 'var(--white)', lineHeight: 1 }}>{value}</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>{label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 80,
        background: 'linear-gradient(transparent, var(--surface))',
        zIndex: 3,
      }} />
    </section>
  )
}
