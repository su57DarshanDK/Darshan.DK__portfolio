import React, { useState, useEffect, useRef } from 'react'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Mail,
  ArrowUp,
  Sparkles,
  Menu,
  X,
  GraduationCap,
  Award,
  Users,
  Camera,
  Maximize2
} from 'lucide-react'

// --- MOTION & DEVICE PREFERENCES HOOK ---
function useMotionSettings() {
  const [settings, setSettings] = useState({
    reducedMotion: false,
    finePointer: true
  })

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(pointer: fine)')

    const update = () => {
      setSettings({
        reducedMotion: motionQuery.matches,
        finePointer: pointerQuery.matches
      })
    }

    update()
    motionQuery.addEventListener('change', update)
    pointerQuery.addEventListener('change', update)

    return () => {
      motionQuery.removeEventListener('change', update)
      pointerQuery.removeEventListener('change', update)
    }
  }, [])

  return {
    reducedMotion: settings.reducedMotion,
    canTilt: settings.finePointer && !settings.reducedMotion
  }
}

// --- SCROLL-TRIGGERED REVEAL COMPONENT ---
function Reveal({ children, delay = 0, className = '', y = 24 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out will-change-transform ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`
      }}
    >
      {children}
    </div>
  )
}

// --- LIGHTWEIGHT 3D TILT CARD (DESKTOP POINTER ONLY) ---
function TiltCard({ children, className = '', maxTilt = 5, canTilt = true, glowColor = 'rgba(16, 185, 129, 0.14)' }) {
  const cardRef = useRef(null)
  const rafRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!canTilt || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return
      const rotateY = (x - 0.5) * (maxTilt * 2)
      const rotateX = (0.5 - y) * (maxTilt * 2)
      cardRef.current.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`
      cardRef.current.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
      cardRef.current.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
    })
  }

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (!cardRef.current) return
    cardRef.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
  }

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-300 ease-out will-change-transform group/tilt ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {canTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-500 z-10"
          style={{
            background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${glowColor}, transparent 65%)`
          }}
        />
      )}
      {children}
    </div>
  )
}

// --- ANIMATED STAT COUNT-UP ---
function CountUp({ target, decimals = 2, duration = 1100 }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(target.toFixed(decimals))
  const startedRef = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true
          const startTime = performance.now()
          const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setDisplay((target * eased).toFixed(decimals))
            if (progress < 1) {
              requestAnimationFrame(tick)
            } else {
              setDisplay(target.toFixed(decimals))
            }
          }
          requestAnimationFrame(tick)
          observer.unobserve(el)
        }
      },
      { threshold: 0.4 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, decimals, duration])

  return <span ref={ref}>{display}</span>
}

// --- GLOBAL AMBIENT BACKGROUND WITH SUBTLE PARTICLES & MOUSE GLOW ---
const AMBIENT_PARTICLES = [
  { left: '8%', top: '18%', size: 2, dur: '11s', delay: '0s' },
  { left: '19%', top: '64%', size: 3, dur: '14s', delay: '1.5s' },
  { left: '28%', top: '32%', size: 2, dur: '12s', delay: '3s' },
  { left: '41%', top: '78%', size: 2, dur: '15s', delay: '0.8s' },
  { left: '54%', top: '22%', size: 3, dur: '13s', delay: '2.2s' },
  { left: '66%', top: '55%', size: 2, dur: '10s', delay: '4s' },
  { left: '77%', top: '16%', size: 2, dur: '16s', delay: '1.2s' },
  { left: '86%', top: '44%', size: 3, dur: '12s', delay: '2.7s' },
  { left: '92%', top: '72%', size: 2, dur: '14s', delay: '0.5s' },
  { left: '14%', top: '86%', size: 2, dur: '13s', delay: '3.5s' },
  { left: '61%', top: '88%', size: 2, dur: '11s', delay: '1.9s' },
  { left: '35%', top: '12%', size: 2, dur: '15s', delay: '2.9s' }
]

function AmbientBackground({ canTilt }) {
  const glowRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    if (!canTilt) return

    const handleMove = (e) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        if (!glowRef.current) return
        glowRef.current.style.setProperty('--bg-x', `${e.clientX}px`)
        glowRef.current.style.setProperty('--bg-y', `${e.clientY}px`)
      })
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [canTilt])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Mouse-responsive soft radial spotlight */}
      {canTilt && (
        <div
          ref={glowRef}
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(650px circle at var(--bg-x, 50%) var(--bg-y, 25%), rgba(16, 185, 129, 0.045), transparent 60%)'
          }}
        />
      )}

      {/* Subtle drifting ambient lights */}
      <div className="absolute -top-32 left-1/4 w-[420px] h-[420px] rounded-full bg-emerald-500/[0.03] blur-[140px] animate-ambient-drift" />
      <div
        className="absolute bottom-1/4 right-1/5 w-[380px] h-[380px] rounded-full bg-zinc-400/[0.025] blur-[130px] animate-ambient-drift"
        style={{ animationDelay: '-7s' }}
      />

      {/* Ultra-subtle floating light points */}
      {AMBIENT_PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-emerald-300/30 animate-particle-float"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            '--p-dur': p.dur,
            '--p-delay': p.delay
          }}
        />
      ))}
    </div>
  )
}

// --- MINIMAL SCROLL PROGRESS BAR ---
function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    let rafId = null
    const update = () => {
      if (!barRef.current) return
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0
      barRef.current.style.transform = `scaleX(${progress})`
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div aria-hidden="true" className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-emerald-500/80 via-emerald-300 to-white/90 transition-transform duration-75"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}

// Custom Project Image Slider with Drag-to-Scroll, Touch Swipe & Navigation Arrows
function ProjectSlider({ mockups = [], title = 'Project preview' }) {
  const containerRef = useRef(null)
  const isDown = useRef(false)
  const startX = useRef(0)
  const scrollLeftPos = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)

  const handleMouseDown = (e) => {
    isDown.current = true
    if (containerRef.current) {
      startX.current = e.pageX - containerRef.current.offsetLeft
      scrollLeftPos.current = containerRef.current.scrollLeft
    }
  }

  const handleMouseLeave = () => {
    isDown.current = false
  }

  const handleMouseUp = () => {
    isDown.current = false
  }

  const handleMouseMove = (e) => {
    if (!isDown.current || !containerRef.current) return
    e.preventDefault()
    const x = e.pageX - containerRef.current.offsetLeft
    const walk = (x - startX.current) * 1.5
    containerRef.current.scrollLeft = scrollLeftPos.current - walk
  }

  const handleScroll = () => {
    if (!containerRef.current) return
    const { scrollLeft, clientWidth } = containerRef.current
    if (clientWidth > 0) {
      const idx = Math.round(scrollLeft / clientWidth)
      setActiveIndex(Math.min(Math.max(idx, 0), mockups.length - 1))
    }
  }

  const scrollToIndex = (index) => {
    if (!containerRef.current) return
    containerRef.current.scrollTo({
      left: index * containerRef.current.clientWidth,
      behavior: 'smooth'
    })
  }

  const handleScrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: -containerRef.current.clientWidth,
        behavior: 'smooth'
      })
    }
  }

  const handleScrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({
        left: containerRef.current.clientWidth,
        behavior: 'smooth'
      })
    }
  }

  if (!mockups || mockups.length === 0) return null

  return (
    <div className="relative group/slider w-full">
      {/* Left Navigation Arrow */}
      {mockups.length > 1 && (
        <button
          type="button"
          onClick={handleScrollLeft}
          aria-label="Previous image"
          className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 z-20 bg-black/65 backdrop-blur-md p-2 rounded-full border border-white/15 hover:border-emerald-400/60 hover:bg-black/90 hover:scale-110 transition-all duration-300 text-white shadow-lg focus:outline-none active:scale-95"
        >
          <ChevronLeft size={18} className="transition-transform group-hover/slider:-translate-x-0.5" />
        </button>
      )}

      {/* Right Navigation Arrow */}
      {mockups.length > 1 && (
        <button
          type="button"
          onClick={handleScrollRight}
          aria-label="Next image"
          className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 z-20 bg-black/65 backdrop-blur-md p-2 rounded-full border border-white/15 hover:border-emerald-400/60 hover:bg-black/90 hover:scale-110 transition-all duration-300 text-white shadow-lg focus:outline-none active:scale-95"
        >
          <ChevronRight size={18} className="transition-transform group-hover/slider:translate-x-0.5" />
        </button>
      )}

      {/* Scrollable Container with Drag & Touch Support */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onScroll={handleScroll}
        className="flex overflow-x-auto touch-pan-x snap-x snap-mandatory gap-3 md:gap-4 scroll-smooth w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] cursor-grab active:cursor-grabbing select-none rounded-xl"
      >
        {mockups.map((mockup, index) => (
          <div
            key={index}
            className="shrink-0 snap-center w-full aspect-[4/3] overflow-hidden rounded-xl border border-zinc-800/90 group-hover/slider:border-zinc-700 transition-colors duration-500 shadow-2xl bg-zinc-950"
          >
            <img
              src={mockup}
              alt={`${title} preview ${index + 1}`}
              draggable={false}
              className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-700 ease-out group-hover/slider:scale-[1.03]"
            />
          </div>
        ))}
      </div>

      {/* Minimal Slide Indicators */}
      {mockups.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-3">
          {mockups.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === idx
                  ? 'w-6 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]'
                  : 'w-1.5 bg-zinc-700 hover:bg-zinc-500'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

// Pixel-perfect SVG Brand Icons (Reliable across all environments)
function GithubIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}

function LinkedinIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

// --- FULL-SIZE ACHIEVEMENT LIGHTBOX MODAL ---
function AchievementModal({ achievement, onClose }) {
  const [renderedAchievement, setRenderedAchievement] = useState(achievement)
  const [isVisible, setIsVisible] = useState(false)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  if (achievement && achievement !== renderedAchievement) {
    setRenderedAchievement(achievement)
  }

  useEffect(() => {
    if (achievement) {
      previousFocusRef.current = document.activeElement

      // Prevent background scrolling without horizontal layout shift
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
      const prevOverflow = document.body.style.overflow
      const prevPaddingRight = document.body.style.paddingRight
      document.body.style.overflow = 'hidden'
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`
      }

      const rafId = requestAnimationFrame(() => {
        setIsVisible(true)
        closeButtonRef.current?.focus()
      })

      return () => {
        cancelAnimationFrame(rafId)
        document.body.style.overflow = prevOverflow
        document.body.style.paddingRight = prevPaddingRight
      }
    } else if (renderedAchievement) {
      const rafId = requestAnimationFrame(() => setIsVisible(false))
      const timer = setTimeout(() => {
        setRenderedAchievement(null)
        if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
          previousFocusRef.current.focus()
        }
      }, 280)
      return () => {
        cancelAnimationFrame(rafId)
        clearTimeout(timer)
      }
    }
  }, [achievement, renderedAchievement])

  useEffect(() => {
    if (!renderedAchievement) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [renderedAchievement, onClose])

  if (!renderedAchievement) return null

  const isAmber = renderedAchievement.accent === 'amber'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-modal-title"
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md transition-opacity duration-300 ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-[94vw] md:w-[82vw] max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl md:rounded-3xl bg-zinc-950/95 border border-zinc-800 ring-1 ring-emerald-500/20 shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_50px_rgba(16,185,129,0.12)] transition-all duration-300 ease-out ${
          isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
        }`}
      >
        {/* Subtle top emerald accent hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
        />

        {/* Close (X) Button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close achievement modal"
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-zinc-300 hover:text-white hover:border-emerald-400/60 hover:bg-zinc-900 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <X size={20} />
        </button>

        {/* Balanced 2-Column Layout on Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Large Achievement Photograph */}
          <div className="lg:col-span-7 relative bg-zinc-900 flex items-center justify-center overflow-hidden min-h-[240px] sm:min-h-[340px] lg:min-h-[480px]">
            <img
              src={renderedAchievement.image}
              alt={renderedAchievement.title}
              className={`w-full h-full object-cover ${renderedAchievement.imagePosition || 'object-center'} select-none`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-zinc-950/40" />
          </div>

          {/* Right: Achievement Title, Event, Badge & Full Description */}
          <div className="lg:col-span-5 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4 sm:space-y-5 pr-8 lg:pr-6">
              {/* Badge */}
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full backdrop-blur-md border text-xs font-mono uppercase tracking-wider font-semibold shadow-lg ${
                    isAmber
                      ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
                      : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                  }`}
                >
                  <Award size={14} />
                  {renderedAchievement.badge}
                </span>
              </div>

              {/* Event / Category */}
              <div
                className={`text-xs font-mono uppercase tracking-widest font-medium ${
                  isAmber ? 'text-amber-400/90' : 'text-emerald-400/90'
                }`}
              >
                {renderedAchievement.event}
              </div>

              {/* Large Readable Title */}
              <h3
                id="achievement-modal-title"
                className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-tight"
              >
                {renderedAchievement.title}
              </h3>

              <div className="w-12 h-[2px] bg-gradient-to-r from-emerald-400 to-zinc-700" />

              {/* Full Description */}
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {renderedAchievement.description}
              </p>
            </div>

            {/* Subtle Footer Hint */}
            <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-zinc-500">
              <span>Winning Moment</span>
              <span>ESC or click outside to close</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// --- CINEMATIC INTRO COMPONENT ---
function CinematicIntro({ onComplete }) {
  const [phase, setPhase] = useState(0)
  const [isFadingOut, setIsFadingOut] = useState(false)

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1300),
      setTimeout(() => setPhase(3), 2100),
      setTimeout(() => setPhase(4), 2700),
      setTimeout(() => setPhase(5), 2900),
      setTimeout(() => {
        setPhase(6)
        setIsFadingOut(true)
      }, 4200),
      setTimeout(() => {
        if (onComplete) onComplete()
      }, 5200)
    ]

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsFadingOut(true)
        setTimeout(() => onComplete && onComplete(), 400)
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-1000 ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Skip button for rapid accessibility */}
      <button
        onClick={() => {
          setIsFadingOut(true)
          setTimeout(() => onComplete && onComplete(), 400)
        }}
        className="absolute top-8 right-8 text-[11px] font-mono tracking-widest uppercase text-zinc-500 hover:text-zinc-200 transition-colors"
      >
        Skip [ESC]
      </button>

      {/* Center Animation Arena */}
      <div className="relative flex flex-col items-center justify-center h-48 w-full px-6">
        {/* The Morphing Geometry (Dot -> 80px line -> Rotate 180 -> Dot -> Dissolve) */}
        {phase < 5 && (
          <div
            className="flex items-center justify-center transition-all duration-700 ease-in-out"
            style={{
              transform: phase >= 2 ? 'rotate(180deg)' : 'rotate(0deg)'
            }}
          >
            <div
              className="bg-white rounded-full transition-all duration-700 ease-in-out shadow-[0_0_20px_rgba(255,255,255,0.8)]"
              style={{
                width: phase === 1 || phase === 2 ? '80px' : phase === 0 || phase === 3 ? '6px' : '0px',
                height: phase === 1 || phase === 2 ? '2px' : phase === 0 || phase === 3 ? '6px' : '0px',
                opacity: phase === 4 ? 0 : 1,
                transform: phase === 4 ? 'scale(0)' : 'scale(1)'
              }}
            />
          </div>
        )}

        {/* Phase 5 Reveal: Massive Heading slides up from masked container */}
        <div className="overflow-hidden py-4">
          <h1
            className={`text-3xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter text-white text-center transition-all duration-1000 cubic-bezier(0.16,1,0.3,1) ${
              phase >= 5
                ? 'translate-y-0 opacity-100'
                : 'translate-y-full opacity-0'
            }`}
          >
            DARSHAN DK <span className="text-zinc-500">PORTFOLIO</span>
          </h1>
        </div>

        {/* Subtle sub-caption during reveal */}
        <div className="overflow-hidden mt-2">
          <p
            className={`text-xs font-mono uppercase tracking-[0.4em] text-zinc-400 transition-all duration-700 delay-200 ${
              phase >= 5 ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
          >
            Creative Technologist &bull; Software Craftsman
          </p>
        </div>
      </div>
    </div>
  )
}

// --- MAIN APPLICATION COMPONENT ---
export default function App() {
  const [introFinished, setIntroFinished] = useState(false)
  const [activeAccordion, setActiveAccordion] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [heroMounted, setHeroMounted] = useState(false)
  const [selectedAchievement, setSelectedAchievement] = useState(null)
  const { canTilt } = useMotionSettings()

  const heroParallaxRef = useRef(null)
  const heroRafRef = useRef(null)

  // Trigger hero entrance once intro completes (or immediately if reduced motion)
  useEffect(() => {
    if (introFinished) {
      const id = requestAnimationFrame(() => setHeroMounted(true))
      return () => cancelAnimationFrame(id)
    }
  }, [introFinished])

  // Track scroll position for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Active section indicator via IntersectionObserver
  useEffect(() => {
    const sectionIds = ['home', 'about', 'focus', 'projects', 'achievements', 'leadership', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Hero 3D Mouse Parallax (Desktop fine pointer only, zero React re-renders)
  const handleHeroMouseMove = (e) => {
    if (!canTilt || !heroParallaxRef.current) return
    const rect = heroParallaxRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5

    if (heroRafRef.current) cancelAnimationFrame(heroRafRef.current)
    heroRafRef.current = requestAnimationFrame(() => {
      if (!heroParallaxRef.current) return
      heroParallaxRef.current.style.setProperty('--hx', nx.toFixed(4))
      heroParallaxRef.current.style.setProperty('--hy', ny.toFixed(4))
    })
  }

  const handleHeroMouseLeave = () => {
    if (heroRafRef.current) cancelAnimationFrame(heroRafRef.current)
    if (!heroParallaxRef.current) return
    heroParallaxRef.current.style.setProperty('--hx', '0')
    heroParallaxRef.current.style.setProperty('--hy', '0')
  }

  // Focus Areas Data (4 areas)
  const focusAreas = [
    {
      id: '01',
      title: 'FULL-STACK DEVELOPMENT',
      desc: 'Building robust, responsive web applications using modern frontend frameworks like React and scalable backend REST APIs with FastAPI.',
      description: 'Building robust, responsive web applications using modern frontend frameworks like React and scalable backend REST APIs with FastAPI.',
      subtitle: 'React.js, FastAPI & Scalable Web Architectures',
      skills: ['React.js', 'FastAPI', 'Tailwind CSS', 'PostgreSQL', 'REST APIs']
    },
    {
      id: '02',
      title: 'AI & MACHINE LEARNING',
      desc: 'Developing intelligent models and analyzing complex datasets using Python, NumPy, Pandas, and modern ML techniques.',
      description: 'Developing intelligent models and analyzing complex datasets using Python, NumPy, Pandas, and modern ML techniques.',
      subtitle: 'Predictive Modeling, NumPy & Exploratory Data Analysis',
      skills: ['Python', 'NumPy', 'Pandas', 'Machine Learning', 'Data Modeling']
    },
    {
      id: '03',
      title: 'IOT & EMBEDDED SYSTEMS',
      desc: 'Engineering connected hardware solutions and real-world sensor integrations using Arduino, ESP32, and Raspberry Pi.',
      description: 'Engineering connected hardware solutions and real-world sensor integrations using Arduino, ESP32, and Raspberry Pi.',
      subtitle: 'Hardware Interfacing & Microcontroller Systems',
      skills: ['Arduino', 'ESP32', 'Raspberry Pi', 'Sensors & Actuators', 'Hardware Protocols']
    },
    {
      id: '04',
      title: 'SOFTWARE DEV & PROBLEM SOLVING',
      desc: 'Writing clean, efficient, and optimized code in C++, Java, and Python to solve complex algorithmic and architectural challenges.',
      description: 'Writing clean, efficient, and optimized code in C++, Java, and Python to solve complex algorithmic and architectural challenges.',
      subtitle: 'Algorithmic Optimization, Data Structures & System Efficiency',
      skills: ['C++', 'Java', 'Python', 'Algorithms', 'Data Structures']
    }
  ]

  // Winning Moments & Achievements Data (Single Source of Truth)
  const achievements = [
    {
      id: 'smart-horizon-2026',
      title: '1ST PLACE - SMART HORIZON 2026',
      event: 'Agriculture Theme (International Hackathon)',
      badge: '1st Place',
      image: '/achievements/smarthorizon.jpg',
      imagePosition: 'object-center',
      accent: 'emerald',
      spanClass: '',
      description:
        'Secured 1st Place at the 48-Hour International Hackathon hosted by New Horizon College of Engineering. Built "CropShift"—an intelligent agricultural platform connecting crop suitability, market demand, and risk analysis. An incredible journey of innovation and problem-solving with Team SQL-X (Yashwin, Nakul, Sahana, Keerthana).'
    },
    {
      id: 'technical-bootcamp',
      title: '1ST PLACE - TECHNICAL BOOTCAMP',
      event: 'New Horizon College of Engineering',
      badge: '1st Place',
      image: '/achievements/bootcamp.jpg',
      imagePosition: 'object-center',
      accent: 'amber',
      spanClass: '',
      description:
        'Developed a reliable wireless emergency alert system designed to improve safety and enable quick responses during critical situations. A proud milestone of innovation and problem-solving, made possible through incredible teamwork with Mohit Bogar and Prasad Bant.'
    },
    {
      id: 'ideation-2026',
      title: 'INDUSTRIAL IoT – TRACK CHAMPION',
      event: 'IDEATION 2026 · ANVESHAN × CONNEXION CLUB',
      badge: 'Track Champion',
      image: '/achievements/IMG_1347.JPG.jpeg',
      imagePosition: 'object-[center_22%]',
      accent: 'emerald',
      spanClass: 'md:col-span-2 lg:col-span-1',
      description:
        'Recognized as the Track Champion in Industrial IoT at IDEATION 2026, organized by Anveshan and Connexion Club at Bapuji Institute of Engineering and Technology (BIET), Davanagere. Received the Consolation Prize in recognition of innovation, technical excellence, and creativity in the Industrial IoT domain.'
    }
  ]

  // Selected Projects Data (The 4 featured projects with local mockups)
  const projects = [
    {
      id: '01',
      title: 'KRISHISETU',
      subtitle: 'Smart Agricultural Marketplace',
      desc: 'A smart agricultural platform designed to strengthen market connections between farmers and buyers. It features digital produce listing management, transparent market price discovery, and location-based market insights.',
      tech: ['React.js', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Python'],
      mockups: [
        '/projects/KRISHISETU/Krishisetu Smart Farming Marketplace.png'
      ],
      demo: '#',
      github: '#',
      accentColor: '#10b981',
      category: 'Agri-Tech & Geospatial'
    },
    {
      id: '02',
      title: 'CropShift',
      subtitle: 'Intelligent Crop Recommendation System',
      desc: 'An AI-driven agricultural decision-support platform helping farmers make informed crop selection decisions based on soil conditions, water availability, market demand, and agricultural risk.',
      tech: ['React.js', 'TypeScript', 'FastAPI', 'Python', 'PostGIS'],
      mockups: [
        '/projects/CropShift/CropShift_Grand_Finale.pptx.jpg',
        '/projects/CropShift/CropShift_Grand_Finale.pptx (1).jpg'
      ],
      demo: '#',
      github: '#',
      accentColor: '#f59e0b',
      category: 'AI Decision Engine'
    },
    {
      id: '03',
      title: 'Smart DC Motor Monitor',
      subtitle: 'Real-Time IoT Dashboard',
      desc: 'An IoT-based real-time monitoring solution designed to track DC motor performance and identify abnormal operating conditions using multiple sensors, vibration tracking, and a live web dashboard.',
      tech: ['ESP32-S3', 'Python', 'FastAPI', 'React.js', 'ADXL345', 'INA219'],
      mockups: [
        '/projects/SmartDCMotor/IMG_0213.JPG.jpeg',
        '/projects/SmartDCMotor/IMG_0221.jpg'
      ],
      demo: '#',
      github: '#',
      accentColor: '#06b6d4',
      category: 'IoT & Telemetry'
    },
    {
      id: '04',
      title: 'GHOSTLINK X',
      subtitle: 'Offline Disaster Communication',
      desc: 'An emergency communication system designed for disaster rescue operations, enabling communication between trapped victims and rescue teams without internet or cellular connectivity using ESP-NOW and custom distress signals.',
      tech: ['Arduino UNO', 'ESP8266', 'ESP-NOW', 'Raspberry Pi 5', 'C/C++'],
      mockups: [
        '/projects/GHOSTLINKX/IMG_7145.jpg',
        '/projects/GHOSTLINKX/IMG_7146.jpg',
        '/projects/GHOSTLINKX/IMG_7153.jpg'
      ],
      demo: '#',
      github: '#',
      accentColor: '#f43f5e',
      category: 'Offline Mesh Rescue'
    }
  ]

  // Tech stack pills ("The Stack")
  const techStack = [
    'Python',
    'Java',
    'C++',
    'JavaScript',
    'TypeScript',
    'React.js',
    'Tailwind CSS',
    'FastAPI',
    'PostgreSQL',
    'MySQL',
    'PostGIS',
    'Machine Learning',
    'NumPy',
    'Pandas',
    'Arduino',
    'ESP32',
    'Raspberry Pi',
    'Git'
  ]

  const navItems = ['Home', 'About', 'Focus Areas', 'Projects', 'Achievements', 'Leadership', 'Contact']

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-emerald-400 selection:text-black">
      {/* Global Scroll Progress Bar */}
      <ScrollProgress />

      {/* Global Ambient Background */}
      <AmbientBackground canTilt={canTilt} />

      {/* 1. CINEMATIC VIDEO-STYLE INTRO */}
      {!introFinished && (
        <CinematicIntro onComplete={() => setIntroFinished(true)} />
      )}

      {/* 2. NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#050505]/80 backdrop-blur-md border-b border-zinc-800/80 py-4 shadow-2xl'
            : 'bg-gradient-to-b from-[#050505] via-[#050505]/70 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-12 flex items-center justify-between">
          {/* Left: Tracked-out uppercase name */}
          <a
            href="#home"
            className="flex items-center gap-2 md:gap-3 group text-xs font-mono font-bold uppercase tracking-[0.3em] md:tracking-[0.35em] text-zinc-300 hover:text-white transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:shadow-[0_0_12px_#34d399] group-hover:scale-125 transition-all duration-300" />
            DARSHAN DK
          </a>

          {/* Right: Desktop Links */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-8 text-xs font-mono uppercase tracking-widest text-zinc-400">
            {navItems.map((item) => {
              const rawAnchor = item.toLowerCase().replace(/\s+/g, '-')
              const targetId = rawAnchor === 'focus-areas' ? 'focus' : rawAnchor
              const isActive = activeSection === targetId
              return (
                <a
                  key={item}
                  href={`#${targetId}`}
                  className={`relative py-1 transition-all duration-300 hover:text-emerald-300 hover:drop-shadow-[0_0_8px_rgba(52,211,153,0.45)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:transition-all after:duration-300 ${
                    isActive
                      ? 'text-white after:w-full after:bg-emerald-400 after:shadow-[0_0_8px_rgba(52,211,153,0.7)]'
                      : 'after:w-0 after:bg-emerald-400/80 hover:after:w-full'
                  }`}
                >
                  {item}
                </a>
              )
            })}
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-emerald-300 transition-colors"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown with smooth transition */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-400 ease-out bg-[#050505]/95 backdrop-blur-xl ${
            mobileMenuOpen ? 'max-h-96 opacity-100 border-b border-zinc-800' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-6 py-5 space-y-3">
            {navItems.map((item) => {
              const rawAnchor = item.toLowerCase().replace(/\s+/g, '-')
              const targetId = rawAnchor === 'focus-areas' ? 'focus' : rawAnchor
              const isActive = activeSection === targetId
              return (
                <a
                  key={item}
                  href={`#${targetId}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-1 text-sm font-mono uppercase tracking-widest transition-colors ${
                    isActive ? 'text-emerald-400' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <span>{item}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                </a>
              )
            })}
          </div>
        </div>
      </header>

      {/* 3. HERO SECTION – CINEMATIC 3D PARALLAX */}
      <section
        id="home"
        ref={heroParallaxRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        style={{ '--hx': 0, '--hy': 0 }}
        className="relative z-10 min-h-screen flex flex-col justify-between items-center pt-24 md:pt-28 pb-6 md:pb-8 px-4 md:px-6 overflow-hidden border-b border-zinc-900"
      >
        {/* Ambient background light gradients with subtle 3D parallax */}
        <div
          className="absolute top-1/4 left-1/2 w-[350px] md:w-[600px] h-[250px] md:h-[350px] bg-zinc-800/20 blur-[100px] md:blur-[130px] rounded-full pointer-events-none transition-transform duration-300 ease-out"
          style={{
            transform: 'translate3d(calc(-50% + var(--hx) * -28px), calc(-50% + var(--hy) * -22px), 0)'
          }}
        />
        <div
          className="absolute top-10 left-10 w-48 md:w-72 h-48 md:h-72 bg-emerald-500/[0.06] blur-[80px] md:blur-[110px] rounded-full pointer-events-none transition-transform duration-300 ease-out"
          style={{
            transform: 'translate3d(calc(var(--hx) * 20px), calc(var(--hy) * 20px), 0)'
          }}
        />

        {/* Top Header Tagline */}
        <div
          className={`z-10 flex flex-col items-center text-center space-y-1.5 md:space-y-2 mt-2 md:mt-4 transition-all duration-700 ease-out ${
            heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="text-[9px] md:text-xs font-mono uppercase tracking-[0.3em] md:tracking-[0.4em] text-zinc-400">
            Selected Works &bull; 2024 &mdash; 2026
          </p>
          <div className="flex items-center gap-2 text-zinc-500 text-[10px] md:text-xs font-mono text-center">
            <span>AVAILABLE FOR SELECTIVE ROLES & COLLABORATIONS</span>
          </div>
        </div>

        {/* Massive Center Text: PORTFOLIO with subtle depth parallax & reveal */}
        <div
          className="z-10 w-full flex items-center justify-center my-auto select-none pointer-events-none px-2 overflow-hidden transition-transform duration-300 ease-out"
          style={{
            transform: 'translate3d(calc(var(--hx) * -14px), calc(var(--hy) * -10px), 0)'
          }}
        >
          <h1
            className={`text-[15vw] md:text-[12vw] font-black tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-700 text-center uppercase transition-all duration-1000 ease-out ${
              heroMounted ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-[0.98]'
            }`}
          >
            PORTFOLIO
          </h1>
        </div>

        {/* Bottom Central Profile Image & Floating Pill with 3D Perspective + Gentle Float */}
        <div
          className={`relative z-20 flex flex-col items-center w-full max-w-md mt-auto transition-all duration-1000 delay-150 ease-out ${
            heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{
            transform: canTilt
              ? 'perspective(1200px) rotateY(calc(var(--hx) * 8deg)) rotateX(calc(var(--hy) * -6deg)) translate3d(calc(var(--hx) * 14px), calc(var(--hy) * 10px), 0)'
              : undefined,
            transition: 'transform 220ms ease-out, opacity 900ms ease-out'
          }}
        >
          {/* Soft light glow behind the portrait */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 top-6 rounded-t-full bg-gradient-to-t from-emerald-500/15 via-white/10 to-transparent blur-2xl pointer-events-none animate-arch-glow"
          />

          {/* Floating Glassmorphic Pill with subtle emerald glow */}
          <div className="absolute -top-4 md:-top-5 z-30 px-3.5 py-1.5 md:px-5 md:py-2 rounded-full bg-zinc-900/85 backdrop-blur-xl border border-zinc-700/70 hover:border-emerald-400/60 shadow-[0_10px_30px_rgba(0,0,0,0.85)] hover:shadow-[0_0_24px_rgba(16,185,129,0.28)] transition-all duration-300 flex items-center gap-2 md:gap-2.5 group/pill">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
            </span>
            <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-zinc-200 group-hover/pill:text-white font-medium transition-colors">
              Computer Science Student
            </span>
          </div>

          {/* Gentle Floating Wrapper */}
          <div className="animate-hero-float">
            {/* Profile Image Container (rounded-t-full) with subtle animated rim glow */}
            <div className="w-56 h-72 sm:w-72 sm:h-96 md:w-[26rem] md:h-[32rem] rounded-t-full border-t border-x border-zinc-700/80 bg-gradient-to-b from-zinc-900/90 via-zinc-950 to-[#050505] relative overflow-hidden flex flex-col items-center justify-end shadow-[0_-25px_60px_rgba(0,0,0,0.95)] ring-1 ring-emerald-400/15">
              {/* Subtle animated arch rim highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-t-full border-t border-emerald-400/30 animate-arch-glow z-10"
              />

              <img
                src="/profile.png"
                alt="Darshan DK"
                className="w-full h-full object-cover object-top scale-[1.35] origin-top translate-y-3 md:translate-y-4 rounded-t-full select-none pointer-events-none"
              />

              {/* Gradient mask at the bottom to blend seamlessly into the dark background */}
              <div className="absolute bottom-0 inset-x-0 h-16 md:h-24 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none z-10" />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className={`z-10 mt-4 md:mt-6 flex flex-col items-center gap-2 group/scroll transition-all duration-1000 delay-300 ${
            heroMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-[9px] md:text-[10px] font-mono uppercase tracking-[0.3em] md:tracking-[0.35em] text-zinc-400 group-hover/scroll:text-emerald-300 transition-colors">
            Scroll to explore
          </span>
          <div className="w-[1px] h-6 md:h-8 bg-gradient-to-b from-emerald-400/80 via-zinc-500 to-transparent animate-pulse" />
        </a>
      </section>

      {/* 4. INTRO / ABOUT SECTION */}
      <section id="about" className="relative z-10 py-16 md:py-32 px-5 md:px-20 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Side: Massive INTRO Header */}
            <Reveal className="lg:col-span-5 lg:sticky lg:top-32">
              <h2 className="text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tight text-white leading-none">
                INTRO
              </h2>
              <div className="w-12 md:w-16 h-[2px] bg-gradient-to-r from-emerald-400 to-white mt-6 md:mt-8" />
              <p className="mt-6 md:mt-8 text-xs font-mono uppercase tracking-widest text-zinc-400 leading-relaxed max-w-xs">
                Obsessed with computational performance, clean code aesthetics, and distributed architectures.
              </p>
            </Reveal>

            {/* Right Side: Bio, Tech Pills, Education Card */}
            <div className="lg:col-span-7 space-y-8 md:space-y-12">
              {/* Short Bio Text */}
              <Reveal delay={80} className="space-y-4 md:space-y-6">
                <p className="text-xl sm:text-2xl md:text-4xl font-light text-zinc-200 leading-snug tracking-tight">
                  I am <span className="font-semibold text-white">Darshan DK</span>, a Computer Science student and software engineer passionate about engineering resilient, scalable systems and visceral interactive experiences.
                </p>
                <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                  My work spans both extremes of the computing stack: from competitive algorithmic optimization and low-latency distributed primitives to highly refined, responsive web interfaces built for high-demand production applications.
                </p>
              </Reveal>

              {/* Tech Stack Pills ("The Stack") */}
              <Reveal delay={140} className="space-y-4 pt-2 md:pt-4">
                <p className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-400">
                  The Stack &bull; Core Technologies & Frameworks
                </p>
                <div className="flex flex-wrap gap-2 md:gap-2.5">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-zinc-800 bg-zinc-950/80 px-3.5 py-1.5 md:px-4 md:py-2 text-xs font-mono text-zinc-300 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-white hover:bg-zinc-900 hover:shadow-[0_0_16px_rgba(16,185,129,0.18)] transition-all duration-300 cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Marks & Education Card with Subtle 3D Tilt & Animated Count-Up */}
              <Reveal delay={200}>
                <TiltCard canTilt={canTilt} maxTilt={4}>
                  <div className="p-6 md:p-8 rounded-2xl border border-zinc-800 hover:border-emerald-500/30 bg-gradient-to-br from-zinc-950 via-zinc-900/40 to-zinc-950 backdrop-blur-sm relative overflow-hidden transition-colors duration-500 shadow-2xl">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/[0.04] blur-[60px] rounded-full pointer-events-none" />

                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 mb-6">
                      <GraduationCap size={16} className="text-emerald-400" />
                      <span>Academic Standing & Education</span>
                    </div>

                    <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 md:gap-8">
                      {/* Column 1: CGPA */}
                      <div className="flex-1 space-y-2">
                        <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                          Cumulative GPA
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl sm:text-5xl font-black tracking-tight text-white">
                            <CountUp target={7.52} decimals={2} />
                          </span>
                          <span className="text-zinc-500 text-xs font-mono">/ 10.0</span>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-800/60 border border-zinc-700/50 text-zinc-300 text-[11px] font-mono">
                          <Award size={12} className="text-emerald-400" />
                          Overall CGPA
                        </div>
                      </div>

                      {/* Subtle Vertical Divider 1 (Desktop) */}
                      <div className="hidden md:block w-[1px] bg-zinc-800 self-stretch my-1" />

                      {/* Subtle Horizontal Divider (Mobile) */}
                      <div className="md:hidden h-[1px] w-full bg-zinc-800/60" />

                      {/* Column 2: SGPA (4th Sem) */}
                      <div className="flex-1 space-y-2">
                        <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                          SGPA (4th Sem)
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl sm:text-5xl font-black tracking-tight text-white">
                            <CountUp target={8.20} decimals={2} />
                          </span>
                          <span className="text-zinc-500 text-xs font-mono">/ 10.0</span>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono">
                          <Sparkles size={12} />
                          Semester 4
                        </div>
                      </div>

                      {/* Subtle Vertical Divider 2 (Desktop) */}
                      <div className="hidden md:block w-[1px] bg-zinc-800 self-stretch my-1" />

                      {/* Subtle Horizontal Divider (Mobile) */}
                      <div className="md:hidden h-[1px] w-full bg-zinc-800/60" />

                      {/* Column 3: University Name */}
                      <div className="flex-[1.4] space-y-2">
                        <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                          University & Program
                        </span>
                        <h3 className="text-lg md:text-xl font-bold text-white tracking-tight leading-snug">
                          New Horizon College of Engineering
                        </h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          B.E. in Computer Science & Engineering &bull; Autonomous Institution
                        </p>
                        <p className="text-[11px] font-mono text-zinc-500">
                          Affiliated to Visvesvaraya Technological University (VTU)
                        </p>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOCUS AREAS (ACCORDION) */}
      <section id="focus" className="relative z-10 py-16 md:py-32 px-5 md:px-20 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <Reveal className="mb-12 md:mb-20">
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight text-white">
              FOCUS AREAS
            </h2>
          </Reveal>

          {/* Accordion Container */}
          <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80">
            {focusAreas.map((area, index) => {
              const isOpen = activeAccordion === index
              return (
                <Reveal key={area.id} delay={index * 70}>
                  <div
                    className={`group transition-all duration-300 rounded-xl px-2 md:px-4 -mx-2 md:-mx-4 ${
                      isOpen
                        ? 'bg-zinc-900/25 shadow-[inset_0_0_0_1px_rgba(16,185,129,0.18)]'
                        : 'hover:bg-zinc-900/15'
                    }`}
                  >
                    {/* Accordion Trigger Header */}
                    <button
                      onClick={() => setActiveAccordion(isOpen ? -1 : index)}
                      className="w-full py-6 md:py-10 flex items-center justify-between text-left focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-baseline gap-4 md:gap-12 transition-transform duration-300 group-hover:translate-x-1">
                        <span
                          className={`text-xs font-mono transition-colors ${
                            isOpen ? 'text-emerald-400' : 'text-zinc-400 group-hover:text-emerald-300'
                          }`}
                        >
                          {area.id}
                        </span>
                        <div>
                          <h3 className="text-xl sm:text-2xl md:text-4xl font-bold uppercase tracking-tight text-white group-hover:text-zinc-200 transition-colors">
                            {area.title}
                          </h3>
                          <p className="text-[11px] md:text-xs font-mono uppercase tracking-widest text-zinc-400 mt-1">
                            {area.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Arrow icon rotating 180 degrees */}
                      <div
                        className={`p-2.5 md:p-3 rounded-full border transition-all duration-500 shrink-0 ml-4 ${
                          isOpen
                            ? 'rotate-180 bg-emerald-400 border-emerald-400 text-black shadow-[0_0_20px_rgba(52,211,153,0.4)]'
                            : 'rotate-0 border-zinc-800 text-white group-hover:border-emerald-400/50 group-hover:scale-105'
                        }`}
                      >
                        <ChevronDown size={18} />
                      </div>
                    </button>

                    {/* Smooth CSS Grid Accordion Content Panel */}
                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100 pb-8 md:pb-10' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pl-6 md:pl-20 max-w-4xl space-y-4 md:space-y-6">
                          <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                            {area.desc || area.description}
                          </p>

                          {area.skills && area.skills.length > 0 && (
                            <div className="flex flex-wrap gap-2 pt-2">
                              {area.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="px-2.5 py-1 rounded-md text-[10px] md:text-[11px] font-mono uppercase tracking-wider bg-zinc-900/90 border border-zinc-800 hover:border-emerald-500/40 text-zinc-300 transition-colors"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. SELECTED WORK (PROJECTS GRID) */}
      <section id="projects" className="relative z-10 py-16 md:py-32 px-5 md:px-20 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <Reveal className="mb-14 md:mb-24">
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight text-white">
              SELECTED WORK
            </h2>
          </Reveal>

          {/* Alternating Project Layout */}
          <div className="space-y-20 md:space-y-32">
            {projects.map((project, idx) => {
              const isEven = idx % 2 === 0
              return (
                <Reveal key={project.id} delay={idx * 60}>
                  <div
                    className={`flex flex-col ${
                      isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    } gap-8 lg:gap-16 items-center`}
                  >
                    {/* 3D Tilt Project Slider Container */}
                    <div className="w-full lg:w-7/12">
                      <TiltCard canTilt={canTilt} maxTilt={4.5} className="rounded-2xl">
                        <div className="p-2 md:p-2.5 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 hover:border-emerald-500/35 hover:shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(16,185,129,0.08)] transition-all duration-500">
                          <ProjectSlider mockups={project.mockups} title={project.title} />
                        </div>
                      </TiltCard>
                    </div>

                    {/* Project Details */}
                    <div className="w-full lg:w-5/12 space-y-4 md:space-y-6">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">
                          PROJECT
                        </span>
                        <span className="text-2xl md:text-3xl font-black font-mono text-zinc-600">
                          {project.id}
                        </span>
                        <span className="h-[1px] flex-1 bg-gradient-to-r from-zinc-800 to-transparent" />
                      </div>

                      <div>
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-tight">
                          {project.title}
                        </h3>
                        {project.subtitle && (
                          <p className="text-[11px] md:text-xs font-mono uppercase tracking-widest text-emerald-400/90 mt-1">
                            {project.subtitle}
                          </p>
                        )}
                      </div>

                      <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                        {project.desc || project.description}
                      </p>

                      {/* Tech-stack pills */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.tech.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs border px-3 py-1 rounded-full border-zinc-800 text-zinc-400 font-mono hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-zinc-200 hover:shadow-[0_0_12px_rgba(16,185,129,0.14)] transition-all duration-300"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* WINNING MOMENTS & ACHIEVEMENTS */}
      <section id="achievements" className="relative z-10 py-16 md:py-32 px-5 md:px-20 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <Reveal className="mb-12 md:mb-20">
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight text-white">
              WINNING MOMENTS
            </h2>
            <p className="mt-3 md:mt-4 text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] md:tracking-[0.3em] text-zinc-400">
              Hackathons &bull; Technical Competitions &bull; 1st Place Victories
            </p>
          </Reveal>

          {/* Responsive Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((ach, idx) => {
              const isAmber = ach.accent === 'amber'
              return (
                <Reveal key={ach.id} delay={80 + idx * 100} className={`h-full ${ach.spanClass}`}>
                  <TiltCard canTilt={canTilt} maxTilt={4} className="h-full">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedAchievement(ach)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSelectedAchievement(ach)
                        }
                      }}
                      aria-label={`View details for ${ach.title}`}
                      className="h-full flex flex-col rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900/40 to-zinc-950 overflow-hidden group cursor-pointer hover:-translate-y-1 hover:border-emerald-500/40 transition-all duration-500 shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                        <img
                          src={ach.image}
                          alt={ach.title}
                          className={`w-full h-full object-cover ${ach.imagePosition} group-hover:scale-105 transition-transform duration-700 ease-out`}
                        />
                        <div className="absolute top-4 left-4 z-10">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md border text-xs font-mono uppercase tracking-wider font-semibold shadow-lg transition-shadow ${
                              isAmber
                                ? 'bg-amber-500/20 border-amber-500/40 text-amber-400 group-hover:shadow-[0_0_16px_rgba(245,158,11,0.35)]'
                                : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400 group-hover:shadow-[0_0_16px_rgba(16,185,129,0.45)]'
                            }`}
                          >
                            <Award size={13} className="group-hover:rotate-12 transition-transform duration-300" />
                            {ach.badge}
                          </span>
                        </div>
                        {/* Subtle clickable expand indicator */}
                        <div className="absolute top-4 right-4 z-10">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-zinc-300 group-hover:text-emerald-300 group-hover:border-emerald-400/50 text-[10px] font-mono uppercase tracking-wider transition-all duration-300">
                            <Maximize2 size={11} className="group-hover:scale-110 transition-transform" />
                            <span className="hidden sm:inline">View</span>
                          </span>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 pointer-events-none" />
                      </div>

                      <div className="p-6 md:p-8 flex flex-col justify-between flex-1 space-y-3 md:space-y-4">
                        <div className="space-y-2 md:space-y-3">
                          <div
                            className={`inline-block text-[11px] md:text-xs font-mono uppercase tracking-widest font-medium ${
                              isAmber ? 'text-amber-400/90' : 'text-emerald-400/90'
                            }`}
                          >
                            {ach.event}
                          </div>
                          <h3 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                            {ach.title}
                          </h3>
                          <p className="text-sm text-zinc-400 leading-relaxed pt-1">
                            {ach.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* LEADERSHIP & CAMPUS INVOLVEMENT */}
      <section id="leadership" className="relative z-10 py-16 md:py-32 px-5 md:px-20 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto space-y-12 md:space-y-16">
          {/* Cinematic Section Header */}
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase text-white leading-none">
                CAMPUS <span className="font-light italic lowercase">leadership</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                Active involvement in student clubs, technical organizations, and campus-wide event leadership, driving community engagement and creative media initiatives.
              </p>
            </div>
          </Reveal>

          {/* Leadership Roles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Card 1 (Board Member: Evolve AI Club) */}
            <Reveal delay={80} className="h-full">
              <TiltCard canTilt={canTilt} maxTilt={4} className="h-full">
                <div className="h-full bg-zinc-900/30 border border-zinc-800 hover:border-emerald-500/35 p-6 md:p-8 rounded-2xl hover:bg-zinc-900/50 transition-all duration-300 flex flex-col justify-between group">
                  <div className="flex items-start justify-between">
                    <div className="p-2.5 md:p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-emerald-400 group-hover:border-emerald-500/30 group-hover:scale-105 transition-all duration-300">
                      <Users size={22} />
                    </div>
                    <span className="text-[10px] md:text-[11px] font-mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                      Board Member
                    </span>
                  </div>
                  <div className="mt-6 md:mt-8 space-y-2">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-white">
                      BOARD MEMBER – EVOLVE AI CLUB
                    </h3>
                    <p className="text-xs md:text-sm font-mono text-zinc-400">
                      (2026-2027) &bull; New Horizon College of Engineering
                    </p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            {/* Card 2 (Board Member: Leo Club) */}
            <Reveal delay={160} className="h-full">
              <TiltCard canTilt={canTilt} maxTilt={4} className="h-full">
                <div className="h-full bg-zinc-900/30 border border-zinc-800 hover:border-emerald-500/35 p-6 md:p-8 rounded-2xl hover:bg-zinc-900/50 transition-all duration-300 flex flex-col justify-between group">
                  <div className="flex items-start justify-between">
                    <div className="p-2.5 md:p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-amber-400 group-hover:border-amber-500/30 group-hover:scale-105 transition-all duration-300">
                      <Award size={22} />
                    </div>
                    <span className="text-[10px] md:text-[11px] font-mono uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                      Board Member
                    </span>
                  </div>
                  <div className="mt-6 md:mt-8 space-y-2">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-white">
                      BOARD MEMBER – LEO CLUB
                    </h3>
                    <p className="text-xs md:text-sm font-mono text-zinc-400">
                      (2025-2026) &bull; New Horizon College of Engineering
                    </p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            {/* Card 3 (Full Width: Media, Creative & Event Management) */}
            <Reveal delay={220} className="md:col-span-2">
              <TiltCard canTilt={canTilt} maxTilt={2.5}>
                <div className="bg-zinc-900/30 border border-zinc-800 hover:border-emerald-500/35 p-6 md:p-8 rounded-2xl hover:bg-zinc-900/50 transition-all duration-300 group space-y-4 md:space-y-6">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="p-2.5 md:p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-emerald-400 group-hover:border-emerald-500/30 group-hover:scale-105 transition-all duration-300 shrink-0">
                      <Camera size={22} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-white">
                        MEDIA, CREATIVE & EVENT MANAGEMENT
                      </h3>
                      <p className="text-[11px] md:text-xs font-mono uppercase tracking-widest text-zinc-500 mt-0.5">
                        Creative Direction &bull; Digital Documentation &bull; Student Outreach
                      </p>
                    </div>
                  </div>

                  <p className="text-sm md:text-base text-zinc-400 leading-relaxed max-w-4xl">
                    Contributed to student activities and college events through event coordination, photography, videography, creative design, reel editing, social media management, promotional campaigns, and digital documentation. Collaborated with teams to plan media coverage, capture event highlights, and enhance student engagement.
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. FOOTER / CONTACT */}
      <footer id="contact" className="relative z-10 py-16 md:py-32 px-5 md:px-20 overflow-hidden bg-[#050505]">
        {/* Ambient background glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[350px] md:w-[800px] h-[200px] md:h-[300px] bg-emerald-500/[0.04] blur-[100px] md:blur-[160px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-12 md:space-y-20 relative z-10">
          {/* Header */}
          <Reveal className="space-y-3 md:space-y-4">
            <h2 className="text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tight text-white leading-none">
              GET IN TOUCH
            </h2>
            <p className="text-sm sm:text-base md:text-xl text-zinc-400 font-light max-w-xl pt-2 md:pt-4">
              Have an intriguing problem to solve, a high-stakes engineering initiative, or want to discuss computer science architectures?
            </p>
          </Reveal>

          {/* Primary Action Button: Message Me */}
          <Reveal delay={80}>
            <a
              href="mailto:darshandk200620@gmail.com"
              className="inline-flex items-center gap-3 md:gap-4 px-8 py-4 md:px-10 md:py-5 rounded-full bg-white text-black font-black text-xs md:text-sm uppercase tracking-widest hover:bg-emerald-300 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(52,211,153,0.45)] hover:scale-105 active:scale-95 group"
            >
              <span>Message Me</span>
              <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </a>
          </Reveal>

          {/* Social and Communication Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-8 md:pt-10 border-t border-zinc-900">
            {[
              {
                name: 'Email',
                handle: 'darshandk200620@gmail.com',
                icon: Mail,
                href: 'mailto:darshandk200620@gmail.com',
                isExternal: false
              },
              {
                name: 'LinkedIn',
                handle: 'darshan-dk-352319340',
                icon: LinkedinIcon,
                href: 'https://www.linkedin.com/in/darshan-dk-352319340',
                isExternal: true
              },
              {
                name: 'GitHub',
                handle: 'su57DarshanDK',
                icon: GithubIcon,
                href: 'https://github.com/su57DarshanDK',
                isExternal: true
              }
            ].map((channel, idx) => {
              const Icon = channel.icon
              return (
                <Reveal key={channel.name} delay={idx * 70}>
                  <a
                    href={channel.href}
                    target={channel.isExternal ? '_blank' : undefined}
                    rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                    className="p-5 md:p-6 rounded-xl border border-zinc-800/80 bg-zinc-950/60 hover:bg-zinc-900 hover:border-emerald-500/40 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition-all duration-300 group flex flex-col justify-between h-32 md:h-36"
                  >
                    <div className="flex justify-between items-center text-zinc-400 group-hover:text-emerald-400 transition-colors">
                      <Icon size={20} />
                      <ArrowUpRight size={14} className="opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                    </div>
                    <div>
                      <span className="text-[10px] md:text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                        {channel.name}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-white group-hover:text-zinc-100 transition-colors mt-0.5 truncate">
                        {channel.handle}
                      </p>
                    </div>
                  </a>
                </Reveal>
              )
            })}
          </div>

          {/* Bottom Bar: Copyright & Back to Top */}
          <div className="pt-8 md:pt-12 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 md:gap-6 text-xs font-mono text-zinc-400 text-center sm:text-left">
            <div>
              &copy; {new Date().getFullYear()} DARSHAN DK. ALL RIGHTS RESERVED.
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <span>LOC: 37.7749&deg; N, 122.4194&deg; W</span>
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 hover:text-emerald-300 transition-colors uppercase tracking-widest group"
              >
                <span>Back to top</span>
                <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Full-Size Achievement Lightbox Modal */}
      <AchievementModal
        achievement={selectedAchievement}
        onClose={() => setSelectedAchievement(null)}
      />
    </div>
  )
}
