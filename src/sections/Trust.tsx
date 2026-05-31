import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation, sectionVariants, staggerContainer, staggerItem } from '../hooks/useScrollAnimation'
import { Star, ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Subramaniam',
    role: 'Founder, AuraFit India',
    avatar: 'PS',
    color: '#6366F1',
    stars: 5,
    text: 'NEXUS took our D2C fitness brand from 0 to ₹1.2Cr monthly revenue in just 7 months. Their paid ads team is something else — ROAS went from 1.8x to 9.2x. Absolutely transformative.',
    result: '9.2x ROAS in 7 months',
  },
  {
    name: 'Rahul Mehta',
    role: 'CEO, TechNova Solutions',
    avatar: 'RM',
    color: '#F5A623',
    stars: 5,
    text: 'We were invisible on Google. NEXUS\'s SEO team got us to page 1 for 18 competitive keywords in under 90 days. Organic leads went up 340%. Honestly didn\'t believe it until I saw the dashboard.',
    result: '340% organic lead growth',
  },
  {
    name: 'Ananya Krishnan',
    role: 'CMO, StyleHaven',
    avatar: 'AK',
    color: '#10B981',
    stars: 5,
    text: 'The social media team at NEXUS understands culture. Our Instagram went from 12K to 280K followers in 5 months. More importantly, 22% of our online revenue is now attributed to social — up from 3%.',
    result: '280K Instagram followers',
  },
  {
    name: 'Vikram Singh',
    role: 'Director, HarvestFarm B2B',
    avatar: 'VS',
    color: '#FF4D1C',
    stars: 5,
    text: "As a B2B agritech company, nobody had cracked our marketing. NEXUS built a complete content-led funnel that now generates 85 qualified leads/month from Google. Pipeline 3x'd in a quarter.",
    result: '85 B2B leads/month',
  },
]

const clientLogos = [
  { name: 'AuraFit', initials: 'AF', color: '#6366F1' },
  { name: 'TechNova', initials: 'TN', color: '#F5A623' },
  { name: 'StyleHaven', initials: 'SH', color: '#10B981' },
  { name: 'HarvestFarm', initials: 'HF', color: '#FF4D1C' },
  { name: 'Luxora', initials: 'LX', color: '#A855F7' },
  { name: 'SwiftPay', initials: 'SP', color: '#00D4FF' },
  { name: 'GreenLeaf', initials: 'GL', color: '#84CC16' },
  { name: 'MedBridge', initials: 'MB', color: '#F59E0B' },
]

const caseStudies = [
  { metric: '₹0 → ₹1.2Cr/mo', desc: 'D2C brand revenue scaled in 7 months', tag: 'E-commerce' },
  { metric: '340%', desc: 'Organic lead growth via SEO in 90 days', tag: 'B2B SaaS' },
  { metric: '12.4x', desc: 'Average client ROI across all verticals', tag: 'All Industries' },
  { metric: '280K', desc: 'Instagram followers gained organically', tag: 'Fashion D2C' },
]

export default function Trust() {
  const { ref, isVisible } = useScrollAnimation()
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent(c => (c + 1) % testimonials.length)
  const t = testimonials[current]

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      id="trust"
      ref={ref}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        background: 'var(--ink)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* BG glow */}
      <div style={{
        position: 'absolute', top: '30%', right: '-10%',
        width: '40vw', height: '40vw',
        background: 'radial-gradient(ellipse, rgba(245,166,35,0.08) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <motion.div
            className="section-tag section-tag-dark"
            initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          >
            Proof & Trust
          </motion.div>
          <motion.h2
            className="display-md"
            initial={{ opacity: 0, y: 30 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            style={{ color: 'var(--white)' }}
          >
            Real businesses.<br /><span className="gradient-text">Real results.</span>
          </motion.h2>
        </div>

        {/* Case Study Metrics */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 20, marginBottom: 72,
        }}>
          {caseStudies.map(({ metric, desc, tag }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i }}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 'var(--radius-lg)',
                padding: '28px 24px',
                position: 'relative',
              }}
            >
              <div style={{
                position: 'absolute', top: 20, right: 20,
                padding: '3px 10px', borderRadius: 999,
                background: 'rgba(255,77,28,0.1)', border: '1px solid rgba(255,77,28,0.2)',
                color: 'var(--accent)', fontSize: 10, fontWeight: 700,
                fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase',
              }}>
                {tag}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <TrendingUp size={16} color="var(--accent)" />
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, color: 'var(--white)', lineHeight: 1, marginBottom: 10 }}>
                {metric}
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>{desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Testimonial Slider */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(32px, 5vw, 56px)',
            marginBottom: 64,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 24 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                style={{ maxWidth: 680 }}
              >
                {/* Stars */}
                <div style={{ display: 'flex', gap: 4, marginBottom: 20 }}>
                  {Array(t.stars).fill(null).map((_, i) => (
                    <Star key={i} size={18} color="#F5A623" fill="#F5A623" />
                  ))}
                </div>

                <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: 'rgba(255,255,255,0.82)', lineHeight: 1.7, marginBottom: 28, fontStyle: 'italic' }}>
                  "{t.text}"
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: t.color + '30', border: `2px solid ${t.color}50`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: t.color,
                  }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--white)' }}>{t.name}</div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{t.role}</div>
                  </div>
                  <div style={{
                    marginLeft: 'auto',
                    padding: '6px 16px', borderRadius: 999,
                    background: 'rgba(255,77,28,0.1)', border: '1px solid rgba(255,77,28,0.2)',
                    color: 'var(--accent)', fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 700,
                  }}>
                    {t.result}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignSelf: 'center' }}>
              <button
                onClick={prev}
                style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  color: 'white', transition: 'all 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: 'var(--accent)', border: 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  color: 'white', transition: 'all 0.2s',
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Dots */}
          <div style={{ display: 'flex', gap: 8, marginTop: 32 }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? 28 : 8, height: 8, borderRadius: 4,
                  background: i === current ? 'var(--accent)' : 'rgba(255,255,255,0.15)',
                  border: 'none', cursor: 'pointer', transition: 'all 0.3s',
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Client Logos Marquee */}
        <motion.div
          initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <p style={{
            textAlign: 'center', fontSize: 12, fontFamily: 'var(--font-display)',
            fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.25)', marginBottom: 28,
          }}>
            Trusted by 340+ growing brands
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
            {clientLogos.map(({ name, initials, color }) => (
              <div
                key={name}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12, padding: '12px 20px',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: 8,
                  background: color + '25', border: `1px solid ${color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 10, color,
                }}>
                  {initials}
                </div>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>
                  {name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
