import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation, sectionVariants, staggerContainer, staggerItem } from '../hooks/useScrollAnimation'
import { Check, Zap, Rocket, Crown, Building2 } from 'lucide-react'

const plans = [
  {
    icon: Zap,
    name: 'Brand Kickstart',
    tagline: 'Perfect for startups & new businesses',
    price: '24,999',
    gst: '+18% GST',
    color: '#6366F1',
    popular: false,
    features: [
      'Basic SEO setup (10 keywords)',
      'Google My Business optimisation',
      'Social media setup (2 platforms)',
      '8 social posts/month',
      'Monthly performance report',
      'Email support',
      '1 landing page design',
    ],
    notIncluded: ['Paid ads management', 'Content writing', 'Dedicated account manager'],
    cta: 'Start Growing',
  },
  {
    icon: Rocket,
    name: 'Growth Engine',
    tagline: 'For SMEs ready to scale fast',
    price: '59,999',
    gst: '+18% GST',
    color: '#FF4D1C',
    popular: true,
    features: [
      'Advanced SEO (30 keywords)',
      'Google & Meta Ads (up to ₹2L ad spend)',
      'Social media management (3 platforms)',
      '20 posts/month + reels',
      '4 SEO blog articles/month',
      'Weekly performance reports',
      'Dedicated account manager',
      'CRO audit & recommendations',
    ],
    notIncluded: ['Brand identity work', 'Custom funnel builds'],
    cta: 'Start Scaling',
  },
  {
    icon: Crown,
    name: 'Revenue Accelerator',
    tagline: 'For established brands chasing dominance',
    price: '1,24,999',
    gst: '+18% GST',
    color: '#F5A623',
    popular: false,
    features: [
      'Full-scale SEO (unlimited keywords)',
      'Omnichannel paid ads (up to ₹5L spend)',
      'All 5 social platforms managed',
      '40 posts + 8 reels/month',
      '10 premium content pieces/month',
      'Brand identity refresh',
      'Custom landing page funnel',
      'Daily reports & live dashboard',
      'Priority support + weekly strategy calls',
      'Influencer coordination (up to 5/month)',
    ],
    notIncluded: [],
    cta: 'Accelerate Now',
  },
  {
    icon: Building2,
    name: 'Infinity Enterprise',
    tagline: 'Fully bespoke for enterprise & conglomerates',
    price: null,
    gst: 'Custom pricing',
    color: '#0A0A0F',
    popular: false,
    features: [
      'Dedicated NEXUS team (6–10 specialists)',
      'Enterprise SEO & content factory',
      'Unlimited ad platforms & budgets',
      'Multi-brand management',
      'Custom tech integrations (CRM, CDP)',
      'White-glove onboarding & strategy',
      'SLA-backed performance guarantees',
      'Monthly C-suite reporting',
      'Competitor intelligence suite',
      'Full brand & creative studio access',
    ],
    notIncluded: [],
    cta: 'Schedule a Call',
  },
]

export default function Pricing() {
  const { ref, isVisible } = useScrollAnimation()
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      id="pricing"
      ref={ref}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        background: 'var(--surface)',
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <motion.div
            className="section-tag"
            initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          >
            Pricing Plans
          </motion.div>
          <motion.h2
            className="display-md"
            initial={{ opacity: 0, y: 30 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            style={{ marginBottom: 12 }}
          >
            Transparent pricing.<br /><span className="gradient-text">Extraordinary returns.</span>
          </motion.h2>
          <motion.p
            className="body-md" style={{ color: 'var(--text-muted)', maxWidth: 500, margin: '0 auto' }}
            initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            No hidden fees. No lock-in contracts. Cancel anytime. All plans include a free 30-day review.
          </motion.p>
        </div>

        {/* Plan Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 20,
          alignItems: 'start',
        }}>
          {plans.map(({ icon: Icon, name, tagline, price, gst, color, popular, features, notIncluded, cta }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: popular ? 'var(--ink)' : 'var(--white)',
                border: popular
                  ? `2px solid var(--accent)`
                  : hovered === i
                  ? `1.5px solid ${color}40`
                  : '1px solid var(--border)',
                borderRadius: 'var(--radius-xl)',
                padding: '36px 28px',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s var(--ease-out)',
                transform: popular ? 'scale(1.03)' : hovered === i ? 'translateY(-6px)' : 'none',
                boxShadow: popular
                  ? '0 24px 80px rgba(255,77,28,0.25)'
                  : hovered === i ? `0 20px 60px rgba(0,0,0,0.08)` : 'none',
                zIndex: popular ? 2 : 1,
              }}
            >
              {/* Popular badge */}
              {popular && (
                <div style={{
                  position: 'absolute', top: 20, right: 20,
                  background: 'var(--accent)', color: 'white',
                  fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 700,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  padding: '4px 12px', borderRadius: 999,
                }}>
                  Most Popular
                </div>
              )}

              {/* Icon */}
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: popular ? 'rgba(255,77,28,0.2)' : color + '14',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 20,
              }}>
                <Icon size={22} color={popular ? 'var(--accent)' : color} />
              </div>

              <h3 style={{
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20,
                color: popular ? 'var(--white)' : 'var(--ink)', marginBottom: 6,
              }}>
                {name}
              </h3>
              <p style={{ fontSize: 13, color: popular ? 'rgba(255,255,255,0.45)' : 'var(--text-muted)', marginBottom: 24 }}>
                {tagline}
              </p>

              {/* Price */}
              <div style={{ marginBottom: 28 }}>
                {price ? (
                  <>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600, color: popular ? 'rgba(255,255,255,0.5)' : 'var(--text-muted)' }}>₹</span>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 36, color: popular ? 'var(--white)' : 'var(--ink)', lineHeight: 1 }}>
                        {price}
                      </span>
                      <span style={{ fontSize: 13, color: popular ? 'rgba(255,255,255,0.4)' : 'var(--text-soft)' }}>/mo</span>
                    </div>
                    <div style={{ fontSize: 12, color: popular ? 'rgba(255,255,255,0.35)' : 'var(--text-soft)', marginTop: 4 }}>{gst}</div>
                  </>
                ) : (
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, color: 'var(--ink)' }}>
                    Custom<br /><span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-muted)' }}>{gst}</span>
                  </div>
                )}
              </div>

              {/* CTA */}
              <button
                className={`btn ${popular ? 'btn-primary' : 'btn-outline'}`}
                style={{ width: '100%', justifyContent: 'center', marginBottom: 28 }}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {cta}
              </button>

              {/* Divider */}
              <div style={{ height: '1px', background: popular ? 'rgba(255,255,255,0.08)' : 'var(--border)', marginBottom: 24 }} />

              {/* Features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <Check size={16} color={popular ? 'var(--accent)' : color} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 13, color: popular ? 'rgba(255,255,255,0.65)' : 'var(--text-main)', lineHeight: 1.5 }}>{f}</span>
                  </div>
                ))}
                {notIncluded.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, opacity: 0.35 }}>
                    <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                      <div style={{ width: 10, height: 1.5, background: 'var(--text-soft)', borderRadius: 1 }} />
                    </div>
                    <span style={{ fontSize: 13, color: 'var(--text-soft)', lineHeight: 1.5 }}>{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          style={{ textAlign: 'center', marginTop: 40, fontSize: 14, color: 'var(--text-soft)' }}
        >
          All prices in INR. GST @ 18% applicable. Minimum 3-month commitment for Growth Engine & above.
        </motion.p>
      </div>
    </motion.section>
  )
}
