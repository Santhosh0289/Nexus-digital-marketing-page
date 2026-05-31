import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation, sectionVariants, staggerContainer, staggerItem } from '../hooks/useScrollAnimation'
import { ChevronLeft, ChevronRight, Search, Megaphone, Share2, Palette, FileText, Globe, ArrowRight } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

const services = [
  {
    icon: Search,
    color: '#FF4D1C',
    title: 'Search Engine Optimisation',
    tag: 'SEO',
    desc: 'Dominate Google with technically superior SEO — from on-page to link authority to Core Web Vitals.',
    benefits: ['Page 1 rankings in 90 days', 'Technical SEO audits', 'Content clusters & topical authority', 'Local & E-commerce SEO'],
  },
  {
    icon: Megaphone,
    color: '#F5A623',
    title: 'Paid Performance Advertising',
    tag: 'PPC / Meta Ads',
    desc: 'Data-driven Google, Meta & YouTube campaigns that maximise ROAS and eliminate wasted spend.',
    benefits: ['Google Search & Shopping Ads', 'Meta & Instagram campaigns', 'YouTube & Display remarketing', 'Conversion rate optimisation'],
  },
  {
    icon: Share2,
    color: '#00D4FF',
    title: 'Social Media Marketing',
    tag: 'SMM',
    desc: 'Build engaged communities and turn followers into brand ambassadors with strategic social content.',
    benefits: ['Platform-native content strategy', 'Community management', 'Influencer campaign execution', 'Viral growth hacking'],
  },
  {
    icon: Palette,
    color: '#A855F7',
    title: 'Brand Identity & Strategy',
    tag: 'Branding',
    desc: 'We build brands that are immediately recognisable, deeply trusted, and impossible to ignore.',
    benefits: ['Logo & visual identity system', 'Brand voice & messaging', 'Brand guidelines document', 'Competitive positioning'],
  },
  {
    icon: FileText,
    color: '#10B981',
    title: 'Content Creation & Strategy',
    tag: 'Content',
    desc: 'Strategic content that educates, converts and builds lasting authority in your market.',
    benefits: ['Long-form SEO blog content', 'Video scripts & reels', 'Email sequences', 'Case studies & whitepapers'],
  },
  {
    icon: Globe,
    color: '#F59E0B',
    title: 'Website Design & CRO',
    tag: 'Web & CRO',
    desc: 'High-converting websites and landing pages built to capture leads and generate sales.',
    benefits: ['Landing page design', 'A/B testing & heatmaps', 'Funnel architecture', 'Speed & mobile optimisation'],
  },
]

export default function Services() {
  const { ref, isVisible } = useScrollAnimation()
  const autoplay = useRef(Autoplay({ delay: 3500, stopOnInteraction: true }))
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [autoplay.current])
  const [selectedIndex, setSelectedIndex] = useState(0)

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)
    return () => { emblaApi.off('select', onSelect) }
  }, [emblaApi])

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      id="services"
      ref={ref}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        background: 'var(--surface)',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 52, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <motion.div
              className="section-tag"
              initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              Services
            </motion.div>
            <motion.h2
              className="display-md"
              initial={{ opacity: 0, y: 30 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
            >
              Everything you need to<br /><span className="gradient-text">grow online</span>
            </motion.h2>
          </div>

          {/* Carousel Controls */}
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={scrollPrev}
              style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'var(--white)', border: '1.5px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--ink)'; (e.currentTarget as HTMLElement).style.color = 'white' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--white)'; (e.currentTarget as HTMLElement).style.color = 'inherit' }}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollNext}
              style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'var(--accent)', border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s',
              }}
            >
              <ChevronRight size={20} color="white" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="embla" ref={emblaRef}>
          <div className="embla__container">
            {services.map(({ icon: Icon, color, title, tag, desc, benefits }, i) => (
              <div className="embla__slide" key={i}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.05 * i }}
                  style={{
                    background: 'var(--white)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '32px',
                    height: '100%',
                    display: 'flex', flexDirection: 'column',
                    transition: 'all 0.3s',
                    cursor: 'default',
                  }}
                  whileHover={{ y: -4, borderColor: color + '40', boxShadow: `0 20px 60px ${color}15` }}
                >
                  {/* Icon + Tag */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                    <div style={{
                      width: 52, height: 52, borderRadius: 14,
                      background: color + '15',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={24} color={color} />
                    </div>
                    <span style={{
                      padding: '4px 12px', borderRadius: 999,
                      background: color + '12', border: `1px solid ${color}30`,
                      color, fontFamily: 'var(--font-display)',
                      fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
                    }}>
                      {tag}
                    </span>
                  </div>

                  <h3 className="display-sm" style={{ marginBottom: 12 }}>{title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>{desc}</p>

                  {/* Benefits */}
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32, flex: 1 }}>
                    {benefits.map(b => (
                      <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--text-main)' }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, flexShrink: 0 }} />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <button
                    className="btn btn-outline btn-sm"
                    style={{ alignSelf: 'flex-start', borderColor: color + '40', color }}
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Get Started <ArrowRight size={14} />
                  </button>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 36 }}>
          {services.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              style={{
                width: selectedIndex === i ? 28 : 8,
                height: 8, borderRadius: 4,
                background: selectedIndex === i ? 'var(--accent)' : 'var(--border)',
                border: 'none', cursor: 'pointer',
                transition: 'all 0.3s',
              }}
            />
          ))}
        </div>
      </div>
    </motion.section>
  )
}
