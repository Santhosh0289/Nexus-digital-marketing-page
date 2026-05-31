import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Results', href: '#trust' },
  { label: 'About', href: '#solution' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      // Get hero section height to know when we've scrolled past it
      const hero = document.getElementById('hero')
      const heroBottom = hero ? hero.offsetTop + hero.offsetHeight : window.innerHeight
      setScrolled(window.scrollY > heroBottom - 120)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transition: 'all 0.45s cubic-bezier(0.16,1,0.3,1)',
          background: scrolled ? 'rgba(247,246,243,0.94)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(10,10,15,0.08)' : 'none',
          boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.06)' : 'none',
        }}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          {/* Logo */}
          <a
            href="#"
            onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}
          >
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'transform 0.3s var(--ease-out), box-shadow 0.3s',
              boxShadow: scrolled ? 'none' : '0 0 20px rgba(255,77,28,0.4)',
            }}>
              <Zap size={20} color="white" fill="white" />
            </div>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: '-0.03em',
              transition: 'color 0.45s cubic-bezier(0.16,1,0.3,1)',
              // Orange on hero (dark bg), black when scrolled (light bg)
              color: scrolled ? 'var(--ink)' : 'var(--accent)',
            }}>
              NEXUS<span style={{ color: scrolled ? 'var(--accent)' : 'var(--gold)' }}>.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="desktop-nav">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 14,
                  color: scrolled ? 'var(--text-muted)' : 'rgba(255,255,255,0.75)',
                  padding: '8px 14px', borderRadius: 8,
                  transition: 'color 0.2s, background 0.2s',
                }}
                onMouseEnter={e => {
                  (e.target as HTMLElement).style.color = scrolled ? 'var(--ink)' : 'white'
                  ;(e.target as HTMLElement).style.background = scrolled ? 'var(--surface-2)' : 'rgba(255,255,255,0.1)'
                }}
                onMouseLeave={e => {
                  (e.target as HTMLElement).style.color = scrolled ? 'var(--text-muted)' : 'rgba(255,255,255,0.75)'
                  ;(e.target as HTMLElement).style.background = 'transparent'
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              className="btn btn-primary btn-sm desktop-nav"
              onClick={() => scrollTo('#contact')}
            >
              Get Free Audit
            </button>
            <button
              className="hamburger-btn"
              onClick={() => setMobileOpen(v => !v)}
              style={{
                background: 'none',
                border: `1.5px solid ${scrolled ? 'var(--border)' : 'rgba(255,255,255,0.25)'}`,
                borderRadius: 8, width: 40, height: 40,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                color: scrolled ? 'var(--ink)' : 'white',
                transition: 'border-color 0.3s, color 0.3s',
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed', top: 72, left: 0, right: 0, zIndex: 999,
              background: 'var(--surface)',
              borderBottom: '1px solid var(--border)',
              padding: '20px 24px 28px',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => scrollTo(link.href)}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18,
                  color: 'var(--ink)', padding: '12px 0',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                {link.label}
              </motion.button>
            ))}
            <button
              className="btn btn-primary"
              style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}
              onClick={() => scrollTo('#contact')}
            >
              Get Free Audit
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) { .desktop-nav { display: none !important; } }
        @media (min-width: 769px) { .hamburger-btn { display: none !important; } }
      `}</style>
    </>
  )
}
