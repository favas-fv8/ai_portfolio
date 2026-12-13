import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { Award, Briefcase, ChevronLeft, ChevronRight, GraduationCap, Sparkles } from 'lucide-react'
import SectionLayout from '@/layouts/SectionLayout'
import { SECTION_IDS } from '@/constants'
import experienceData from '@/data/experience.json'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useTheme } from '@/hooks/useTheme'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/utils/cn'

const kindIcons = {
  hackathon: Award,
  'academic-mini': GraduationCap,
  internship: Briefcase,
  'academic-major': GraduationCap,
  featured: Sparkles,
}

type Milestone = (typeof experienceData)[number]

function MilestoneCard({ item, index }: { item: Milestone; index: number }) {
  const { theme } = useTheme()
  const isLight = theme === 'light'
  const reduced = useReducedMotion()
  const cardRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const visible = useInView(cardRef, { once: true, margin: '-40px' })
  const dotActive = useInView(dotRef, { once: false, margin: '0px -35% 0px -35%' })
  const isFeatured = item.featured === true
  const kind = (item.kind as keyof typeof kindIcons | undefined) ?? 'internship'
  const Icon = kindIcons[kind]

  return (
    <div ref={cardRef} data-milestone className={cn('xp-milestone', isFeatured && 'is-featured')}>
      <div className="xp-meta">
        <span className={cn('xp-year', isFeatured && 'text-accent-300')}>{item.startDate}</span>
        <span className="xp-kind">{item.location}</span>
      </div>

      <div className="xp-dot-rail" aria-hidden="true">
        <div ref={dotRef} className="xp-dot-wrap">
          <AnimatePresence>
            {dotActive && !reduced && (
              <motion.span
                className="xp-dot-ripple"
                initial={{ scale: 1, opacity: 0.65 }}
                animate={{ scale: 2.1, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
              />
            )}
          </AnimatePresence>
          <span className={cn('xp-dot', isFeatured && 'is-featured', dotActive && 'is-active')} />
        </div>
      </div>

      <motion.article
        className={cn(
          'xp-card glass',
          isFeatured && 'xp-card-featured',
          isLight ? 'border-black/10' : 'border-white/5',
        )}
        initial={reduced ? false : { opacity: 0, y: 26 }}
        animate={visible || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
        transition={{ duration: 0.55, delay: reduced ? 0 : index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className={cn('xp-icon', isFeatured && 'is-featured')}>
              <Icon size={14} aria-hidden="true" />
            </span>
            <span
              className={cn(
                'truncate text-[11px] font-mono uppercase tracking-wider',
                isFeatured ? 'text-accent-300' : 'text-accent-400',
              )}
            >
              {item.company}
            </span>
          </div>
          {isFeatured && (
            <span className="xp-featured-badge">
              <Sparkles size={10} aria-hidden="true" /> Featured
            </span>
          )}
        </div>

        <h3 className="xp-title">{item.role}</h3>

        <p className="xp-desc">{item.description}</p>

        {item.achievements.length > 0 && (
          <ul className="xp-list">
            {item.achievements.map((achievement, i) => (
              <li key={i}>
                <span aria-hidden="true">▸</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        )}

        {item.technologies.length > 0 && (
          <div className="xp-tags">
            {item.technologies.map(tech => (
              <span key={tech} className="xp-tag">
                {tech}
              </span>
            ))}
          </div>
        )}
      </motion.article>
    </div>
  )
}

export default function Experience() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const [progress, setProgress] = useState(0)

  const syncScroll = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setAtStart(el.scrollLeft <= 2)
    setAtEnd(max <= 2 || el.scrollLeft >= max - 2)
    setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 1)
  }, [])

  useEffect(() => {
    syncScroll()
    window.addEventListener('resize', syncScroll)
    return () => window.removeEventListener('resize', syncScroll)
  }, [syncScroll])

  const nudge = useCallback((direction: -1 | 1) => {
    const el = scrollerRef.current
    if (!el) return
    const first = el.querySelector<HTMLElement>('[data-milestone]')
    const gap = first?.parentElement
      ? parseFloat(getComputedStyle(first.parentElement).columnGap) || 28
      : 28
    const step = (first?.getBoundingClientRect().width ?? 340) + gap
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }, [])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const el = scrollerRef.current
    if (!el) return
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      nudge(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      nudge(-1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      el.scrollTo({ left: 0, behavior: 'smooth' })
    } else if (event.key === 'End') {
      event.preventDefault()
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' })
    }
  }

  return (
    <SectionLayout id={SECTION_IDS.experience} className="bg-dark-900">
      <AnimatedSection className="text-center mb-8 md:mb-12">
        <p className="text-sm font-mono text-accent-400 tracking-widest uppercase mb-4">Career</p>
        <h2 className="text-4xl md:text-5xl font-bold">
          Project <span className="text-gradient">Experience</span>
        </h2>
      </AnimatedSection>

      <p id="xp-help" className="sr-only">
        Horizontally scrollable experience timeline from 2022 to 2026. Use the left and right arrow
        keys, the navigation buttons, or swipe horizontally to move between milestones.
      </p>

      <div className="flex items-center justify-between gap-4 mb-5">
        <p className="text-xs font-mono text-dark-400 tracking-wide">
          2022 — 2026 <span className="mx-2 opacity-40">/</span> Swipe or use arrows
        </p>
        <div className="flex items-center gap-2">
          <div
            className="hidden sm:block w-24 h-1 rounded-full bg-dark-700/70 overflow-hidden mr-1"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-accent-500 transition-[width] duration-300"
              style={{ width: `${Math.max(6, progress * 100)}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => nudge(-1)}
            disabled={atStart}
            aria-label="Scroll experience timeline left"
            className="xp-control"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            disabled={atEnd}
            aria-label="Scroll experience timeline right"
            className="xp-control"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="xp-scroll"
        role="region"
        aria-label="Experience timeline"
        aria-describedby="xp-help"
        tabIndex={0}
        onScroll={syncScroll}
        onKeyDown={handleKeyDown}
      >
        <div className="xp-track">
          <div className="xp-line" aria-hidden="true" />
          {experienceData.map((item, index) => (
            <MilestoneCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </SectionLayout>
  )
}
