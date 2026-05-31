import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Zap, Instagram, Linkedin, Twitter, Youtube, Mail, Phone } from 'lucide-react'

const footerLinks = {
  Services: ['SEO & Content', 'Paid Advertising', 'Social Media', 'Branding', 'Website & CRO'],
  Company: ['About NEXUS', 'Our Team', 'Case Studies', 'Blog', 'Careers'],
  Plans: ['Brand Kickstart', 'Growth Engine', 'Revenue Accelerator', 'Infinity Enterprise'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Refund Policy', 'Cookie Policy'],
}

const socials = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Twitter, label: 'Twitter / X' },
  { icon: Youtube, label: 'YouTube' },
]

export default function Footer() {
  const { ref, isVisible } = useScrollAnimation(0.05)

  return (
    <footer
      ref={ref}
      style={{
        background: 'var(--ink-soft)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: 72, paddingBottom: 40,
      }}
    >
      <div className="container">
        {/* Top row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto repeat(4, 1fr)',
            gap: 40,
            marginBottom: 64,
            flexWrap: 'wrap' as const,
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div style={{ minWidth: 220 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'var(--accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Zap size={20} color="white" fill="white" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: 'var(--white)', letterSpacing: '-0.03em' }}>
                NEXUS<span style={{ color: 'var(--accent)' }}>.</span>
              </span>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', lineHeight: 1.8, maxWidth: 220, marginBottom: 24 }}>
              India's most results-driven digital marketing agency. We engineer growth systems, not just campaigns.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  style={{
                    width: 36, height: 36, borderRadius: 9,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)',
                    transition: 'all 0.2s', textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'var(--accent)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'
                    ;(e.currentTarget as HTMLElement).style.color = 'white'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'
                    ;(e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)'
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} style={{ minWidth: 130 }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, color: 'var(--white)', marginBottom: 18, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                {heading}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--white)'}
                      onMouseLeave={e => (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.4)'}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Contact bar */}
        <motion.div
          initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          style={{
            display: 'flex', gap: 32, flexWrap: 'wrap',
            padding: '24px', borderRadius: 'var(--radius-lg)',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
            marginBottom: 40,
          }}
        >
          {[
            { icon: Mail, text: 'hello@nexusdigital.in' },
            { icon: Phone, text: '+91 98765 43210' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icon size={15} color="var(--accent)" />
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>{text}</span>
            </div>
          ))}
          <div style={{ marginLeft: 'auto' }}>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get Free Audit
            </button>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12,
          paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.25)' }}>
            © 2026 NEXUS Digital Pvt. Ltd. All rights reserved. GST: 27AAAXX0000X1Z5
          </p>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.18)' }}>
            Made with ♥ in Mumbai, India
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
