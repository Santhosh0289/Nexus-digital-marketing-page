import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation, sectionVariants, fadeInLeft, fadeInRight } from '../hooks/useScrollAnimation'
import { Send, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react'

type FormData = {
  name: string
  email: string
  phone: string
  company: string
  service: string
  budget: string
  message: string
}

const initForm: FormData = {
  name: '', email: '', phone: '', company: '',
  service: '', budget: '', message: '',
}

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation()
  const [form, setForm] = useState<FormData>(initForm)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1800))
    setLoading(false)
    setSubmitted(true)
  }

  const inputStyle = (field: string): React.CSSProperties => ({
    padding: '14px 18px',
    border: `1.5px solid ${focused === field ? 'var(--accent)' : 'var(--border)'}`,
    borderRadius: 'var(--radius-md)',
    fontFamily: 'var(--font-body)',
    fontSize: 15,
    background: 'var(--white)',
    color: 'var(--text-main)',
    outline: 'none',
    width: '100%',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxShadow: focused === field ? '0 0 0 4px rgba(255,77,28,0.1)' : 'none',
  })

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      id="contact"
      ref={ref}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        background: 'var(--surface)',
      }}
    >
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 64,
          alignItems: 'start',
        }}>
          {/* Left Info */}
          <div>
            <motion.div
              className="section-tag"
              initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
            >
              Get In Touch
            </motion.div>
            <motion.h2
              className="display-md"
              initial={{ opacity: 0, y: 30 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              style={{ marginBottom: 20 }}
            >
              Ready to engineer<br /><span className="gradient-text">your growth?</span>
            </motion.h2>
            <motion.p
              className="body-md" style={{ color: 'var(--text-muted)', marginBottom: 40 }}
              initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Book your free 30-minute growth audit. We'll analyse your current marketing, identify the 3 biggest revenue leaks, and show you exactly how we'd fix them — no obligation.
            </motion.p>

            {/* Contact Details */}
            <motion.div
              style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
              initial={{ opacity: 0, x: -20 }} animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              {[
                { icon: Mail, label: 'Email Us', value: 'hello@nexusdigital.in' },
                { icon: Phone, label: 'Call Us', value: '+91 98765 43210' },
                { icon: MapPin, label: 'Our Office', value: 'Bandra West, Mumbai — 400050' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: 'rgba(255,77,28,0.08)', border: '1px solid rgba(255,77,28,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Icon size={18} color="var(--accent)" />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 12, color: 'var(--text-soft)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>
                      {label}
                    </div>
                    <div style={{ fontWeight: 500, fontSize: 15, color: 'var(--ink)' }}>{value}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Promise Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              style={{
                marginTop: 40,
                padding: '24px', borderRadius: 'var(--radius-lg)',
                background: 'var(--ink)', border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--white)', marginBottom: 8 }}>
                Our Audit Promise
              </p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
                We respond within 2 hours. Your audit call is free, zero-pressure, and includes a custom marketing roadmap document — yours to keep regardless.
              </p>
            </motion.div>
          </div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25 }}
            style={{
              background: 'var(--white)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-xl)',
              padding: 'clamp(28px, 4vw, 44px)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.06)',
            }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', padding: '40px 0' }}
              >
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: 'rgba(34,197,94,0.1)', border: '2px solid rgba(34,197,94,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 24px',
                }}>
                  <CheckCircle2 size={36} color="#22c55e" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, marginBottom: 12 }}>
                  You're on the list!
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 15, lineHeight: 1.7 }}>
                  Our team will reach out within 2 hours with your personalised audit calendar link.
                </p>
                <button
                  className="btn btn-outline"
                  style={{ marginTop: 28 }}
                  onClick={() => { setSubmitted(false); setForm(initForm) }}
                >
                  Submit Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  {[
                    { field: 'name' as const, label: 'Full Name', type: 'text', placeholder: 'Rahul Sharma' },
                    { field: 'email' as const, label: 'Email', type: 'email', placeholder: 'rahul@company.com' },
                    { field: 'phone' as const, label: 'Phone', type: 'tel', placeholder: '+91 98765 43210' },
                    { field: 'company' as const, label: 'Company Name', type: 'text', placeholder: 'Acme Corp' },
                  ].map(({ field, label, type, placeholder }) => (
                    <div key={field} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <label style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {label} <span style={{ color: 'var(--accent)' }}>*</span>
                      </label>
                      <input
                        type={type}
                        required
                        placeholder={placeholder}
                        value={form[field]}
                        onChange={set(field)}
                        onFocus={() => setFocused(field)}
                        onBlur={() => setFocused(null)}
                        style={inputStyle(field)}
                      />
                    </div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Service Needed
                    </label>
                    <select
                      value={form.service}
                      onChange={set('service')}
                      onFocus={() => setFocused('service')}
                      onBlur={() => setFocused(null)}
                      style={{ ...inputStyle('service'), cursor: 'pointer', appearance: 'none' }}
                    >
                      <option value="">Select service...</option>
                      <option>SEO</option>
                      <option>Paid Ads (PPC)</option>
                      <option>Social Media Marketing</option>
                      <option>Branding</option>
                      <option>Content Creation</option>
                      <option>Website & CRO</option>
                      <option>Full Growth Package</option>
                    </select>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Monthly Budget
                    </label>
                    <select
                      value={form.budget}
                      onChange={set('budget')}
                      onFocus={() => setFocused('budget')}
                      onBlur={() => setFocused(null)}
                      style={{ ...inputStyle('budget'), cursor: 'pointer', appearance: 'none' }}
                    >
                      <option value="">Select range...</option>
                      <option>Under ₹25,000</option>
                      <option>₹25,000 – ₹60,000</option>
                      <option>₹60,000 – ₹1,25,000</option>
                      <option>₹1,25,000 – ₹3,00,000</option>
                      <option>₹3,00,000+</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Tell us about your goals
                  </label>
                  <textarea
                    rows={4}
                    placeholder="E.g. We're a D2C brand selling organic skincare. We want to scale from ₹5L to ₹50L/month in 6 months..."
                    value={form.message}
                    onChange={set('message')}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    style={{ ...inputStyle('message'), resize: 'vertical', minHeight: 100 }}
                  />
                </div>

                <motion.button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  style={{ justifyContent: 'center', width: '100%' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                >
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{
                        width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)',
                        borderTopColor: 'white', borderRadius: '50%',
                        animation: 'spin-slow 0.8s linear infinite',
                        display: 'inline-block',
                      }} />
                      Submitting...
                    </span>
                  ) : (
                    <><Send size={18} /> Book My Free Audit</>
                  )}
                </motion.button>

                <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-soft)' }}>
                  No spam. No obligation. Respond within 2 hours.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
