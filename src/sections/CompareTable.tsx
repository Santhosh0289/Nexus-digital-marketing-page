import { motion } from 'framer-motion'
import { useScrollAnimation, sectionVariants, fadeInLeft, fadeInRight } from '../hooks/useScrollAnimation'
import { Check, X, Minus } from 'lucide-react'

type CellValue = true | false | string | null

const rows: { feature: string; kickstart: CellValue; growth: CellValue; accelerator: CellValue; enterprise: CellValue }[] = [
  { feature: 'SEO Keywords', kickstart: '10', growth: '30', accelerator: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Paid Ads Management', kickstart: false, growth: '≤₹2L budget', accelerator: '≤₹5L budget', enterprise: 'Unlimited' },
  { feature: 'Social Platforms', kickstart: '2', growth: '3', accelerator: '5', enterprise: 'All' },
  { feature: 'Monthly Posts', kickstart: '8', growth: '20 + Reels', accelerator: '40 + 8 Reels', enterprise: 'Unlimited' },
  { feature: 'Blog / Content Writing', kickstart: false, growth: '4 articles', accelerator: '10 pieces', enterprise: 'Unlimited' },
  { feature: 'Brand Identity Work', kickstart: false, growth: false, accelerator: true, enterprise: true },
  { feature: 'Dedicated Account Manager', kickstart: false, growth: true, accelerator: true, enterprise: true },
  { feature: 'Landing Page / Funnel', kickstart: '1 page', growth: false, accelerator: 'Custom funnel', enterprise: 'Multiple funnels' },
  { feature: 'Performance Reports', kickstart: 'Monthly', growth: 'Weekly', accelerator: 'Daily', enterprise: 'Custom SLA' },
  { feature: 'Strategy Calls', kickstart: false, growth: 'Monthly', accelerator: 'Weekly', enterprise: 'Dedicated team' },
  { feature: 'CRO Audit', kickstart: false, growth: true, accelerator: true, enterprise: true },
  { feature: 'Influencer Management', kickstart: false, growth: false, accelerator: '5/month', enterprise: 'Unlimited' },
  { feature: 'Live Dashboard Access', kickstart: false, growth: false, accelerator: true, enterprise: true },
  { feature: 'White-glove Onboarding', kickstart: false, growth: false, accelerator: false, enterprise: true },
  { feature: 'Custom Integrations (CRM/CDP)', kickstart: false, growth: false, accelerator: false, enterprise: true },
]

const headers = ['Brand Kickstart', 'Growth Engine', 'Revenue Accelerator', 'Infinity Enterprise']
const prices  = ['₹24,999/mo', '₹59,999/mo', '₹1,24,999/mo', 'Custom']

function Cell({ value, highlight }: { value: CellValue; highlight?: boolean }) {
  const base: React.CSSProperties = { transition: 'background 0.2s' }
  const cls = highlight ? 'highlight-col' : ''

  if (value === true)  return <td className={cls} style={base}><Check size={16} color="#22c55e" strokeWidth={2.5} style={{ margin: '0 auto', display: 'block' }} /></td>
  if (value === false) return <td className={cls} style={{ ...base, opacity: 0.3 }}><X size={15} color="#6B6B80" style={{ margin: '0 auto', display: 'block' }} /></td>
  if (value === null)  return <td className={cls} style={{ ...base, color: '#9999AA' }}><Minus size={15} style={{ margin: '0 auto', display: 'block' }} /></td>
  return (
    <td className={cls} style={{ ...base, fontSize: 13, fontWeight: 500, color: highlight ? 'var(--accent)' : 'var(--text-main)' }}>
      {value}
    </td>
  )
}

export default function CompareTable() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      id="compare"
      ref={ref}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        background: 'var(--surface-2)',
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <motion.div
            className="section-tag"
            initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          >
            Plan Comparison
          </motion.div>
          <motion.h2
            className="display-md"
            initial={{ opacity: 0, y: 30 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Compare every detail.<br /><span className="gradient-text">Pick your plan.</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          style={{ overflowX: 'auto', borderRadius: 'var(--radius-lg)', boxShadow: '0 4px 40px rgba(0,0,0,0.06)' }}
        >
          <table className="compare-table" style={{ minWidth: 680, padding:10 }}>
            <thead>
              <tr>
                <th style={{ fontSize: 13, fontWeight: 700 }}>Feature</th>
                {headers.map((h, i) => (
                  <th key={h} style={{ position: 'relative' }}>
                    <div>{h}</div>
                    <div style={{fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 12, opacity: 0.6, marginTop: 3 }}>{prices[i]}</div>
                    {i === 1 && (
                      <div style={{
                        position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)',
                        background: 'var(--accent)', color: 'white', fontSize: 10, fontWeight: 700,
                        padding: '2px 10px', borderRadius: 999, whiteSpace: 'nowrap',
                      }}>
                        MOST POPULAR
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(({ feature, kickstart, growth, accelerator, enterprise }) => (
                <tr key={feature}>
                  <td style={{ fontWeight: 500, fontSize: 14, color: 'var(--ink)', textAlign: 'left', paddingLeft: 24 }}>{feature}</td>
                  <Cell value={kickstart} />
                  <Cell value={growth} highlight />
                  <Cell value={accelerator} />
                  <Cell value={enterprise} />
                </tr>
              ))}
              <tr>
                <td style={{ paddingLeft: 24, paddingTop: 20, paddingBottom: 20, background: 'var(--surface-2)' }} />
                {['#contact', '#contact', '#contact', '#contact'].map((href, i) => (
                  <td key={i} className={i === 1 ? 'highlight-col' : ''} style={{ paddingTop: 20, paddingBottom: 20, background: i % 2 === 0 ? 'var(--surface-2)' : 'var(--surface-2)' }}>
                    <button
                      className={`btn btn-sm ${i === 1 ? 'btn-primary' : 'btn-outline'}`}
                      style={{ margin: '0 auto', display: 'flex' }}
                      onClick={() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      Choose
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </motion.div>
      </div>
    </motion.section>
  )
}
