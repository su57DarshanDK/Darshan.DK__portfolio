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
  Terminal,
  Code2,
  Cpu,
  Layers
} from 'lucide-react'

// Custom Project Image Slider with Drag-to-Scroll & Navigation Arrows
function ProjectSlider({ mockups = [] }) {
  const containerRef = useRef(null)
  const isDown = useRef(false)
  const startX = useRef(0)
  const scrollLeftPos = useRef(0)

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
    <div className="relative group w-full">
      {/* Left Navigation Arrow */}
      {mockups.length > 1 && (
        <button
          type="button"
          onClick={handleScrollLeft}
          aria-label="Previous image"
          className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 z-20 bg-black/60 backdrop-blur-md p-2 rounded-full border border-white/10 hover:bg-white/20 transition-all text-white shadow-lg focus:outline-none active:scale-95"
        >
          <ChevronLeft size={18} />
        </button>
      )}

      {/* Right Navigation Arrow */}
      {mockups.length > 1 && (
        <button
          type="button"
          onClick={handleScrollRight}
          aria-label="Next image"
          className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 z-20 bg-black/60 backdrop-blur-md p-2 rounded-full border border-white/10 hover:bg-white/20 transition-all text-white shadow-lg focus:outline-none active:scale-95"
        >
          <ChevronRight size={18} />
        </button>
      )}

      {/* Scrollable Container with Drag & Touch Support */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="flex overflow-x-auto touch-pan-x snap-x snap-mandatory gap-3 md:gap-4 scroll-smooth w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] cursor-grab active:cursor-grabbing select-none"
      >
        {mockups.map((mockup, index) => (
          <img
            key={index}
            src={mockup}
            alt={`Project preview ${index + 1}`}
            draggable={false}
            className="shrink-0 snap-center w-full aspect-[4/3] object-cover rounded-xl border border-zinc-800 pointer-events-none select-none shadow-2xl transition-all duration-300"
          />
        ))}
      </div>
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

// --- CINEMATIC INTRO COMPONENT ---
function CinematicIntro({ onComplete }) {
  // sequence phases:
  // 0: dot appears
  // 1: stretches into 80px line
  // 2: rotates 180deg
  // 3: shrinks back to dot
  // 4: dot disappears
  // 5: heading slides up from masked container
  // 6: fade out overlay
  const [phase, setPhase] = useState(0)
  const [isFadingOut, setIsFadingOut] = useState(false)

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),   // Stretch into 80px line
      setTimeout(() => setPhase(2), 1300),  // Rotate 180deg
      setTimeout(() => setPhase(3), 2100),  // Shrink back into dot
      setTimeout(() => setPhase(4), 2700),  // Dot disappears
      setTimeout(() => setPhase(5), 2900),  // Heading slides up
      setTimeout(() => {
        setPhase(6)
        setIsFadingOut(true)
      }, 4200),                             // Fade out overlay
      setTimeout(() => {
        if (onComplete) onComplete()
      }, 5200)                              // Fully unmount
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

  // Track scroll position for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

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
        '/projects/SmartDCMotor/IMG_0203.jpg',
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black">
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
            <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:shadow-[0_0_10px_#34d399] transition-all" />
            DARSHAN DK
          </a>

          {/* Right: Desktop Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-zinc-400">
            {['Home', 'About', 'Focus Areas', 'Projects', 'Achievements', 'Leadership', 'Contact'].map((item) => {
              const anchor = item.toLowerCase().replace(/\s+/g, '-')
              return (
                <a
                  key={item}
                  href={`#${anchor === 'focus-areas' ? 'focus' : anchor}`}
                  className="hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-white hover:after:w-full after:transition-all after:duration-300"
                >
                  {item}
                </a>
              )
            })}
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-white"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#050505]/95 backdrop-blur-xl border-b border-zinc-800 px-6 py-6 space-y-4">
            {['Home', 'About', 'Focus Areas', 'Projects', 'Achievements', 'Leadership', 'Contact'].map((item) => {
              const anchor = item.toLowerCase().replace(/\s+/g, '-')
              return (
                <a
                  key={item}
                  href={`#${anchor === 'focus-areas' ? 'focus' : anchor}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-mono uppercase tracking-widest text-zinc-300 hover:text-white"
                >
                  {item}
                </a>
              )
            })}
          </div>
        )}
      </header>

      {/* 3. HERO SECTION */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col justify-between items-center pt-24 md:pt-28 pb-6 md:pb-8 px-4 md:px-6 overflow-hidden border-b border-zinc-900"
      >
        {/* Ambient background light gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[250px] md:h-[350px] bg-zinc-800/20 blur-[100px] md:blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute top-10 left-10 w-48 md:w-72 h-48 md:h-72 bg-blue-900/10 blur-[80px] md:blur-[100px] rounded-full pointer-events-none" />

        {/* Top Header Tagline */}
        <div className="z-10 flex flex-col items-center text-center space-y-1.5 md:space-y-2 mt-2 md:mt-4">
          <p className="text-[9px] md:text-xs font-mono uppercase tracking-[0.3em] md:tracking-[0.4em] text-zinc-400">
            Selected Works &bull; 2024 &mdash; 2026
          </p>
          <div className="flex items-center gap-2 text-zinc-500 text-[10px] md:text-xs font-mono text-center">
            <span>AVAILABLE FOR SELECTIVE ROLES & COLLABORATIONS</span>
          </div>
        </div>

        {/* Massive Center Text: PORTFOLIO */}
        <div className="z-10 w-full flex items-center justify-center my-auto select-none pointer-events-none px-2">
          <h1 className="text-[15vw] md:text-[12vw] font-black tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-700 text-center uppercase">
            PORTFOLIO
          </h1>
        </div>

        {/* Bottom Central Profile Image & Floating Pill */}
        <div className="relative z-20 flex flex-col items-center w-full max-w-md mt-auto">
          {/* Floating Glassmorphic Pill */}
          <div className="absolute -top-4 md:-top-5 z-30 px-3.5 py-1.5 md:px-5 md:py-2 rounded-full bg-zinc-900/80 backdrop-blur-xl border border-zinc-700/60 shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center gap-2 md:gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-zinc-200 font-medium">
              Computer Science Student
            </span>
          </div>

          {/* Profile Image Container (rounded-t-full) */}
          <div className="w-48 h-64 sm:w-64 sm:h-80 md:w-96 md:h-[30rem] rounded-t-full border-t border-x border-zinc-700/80 bg-gradient-to-b from-zinc-900/90 via-zinc-950 to-[#050505] relative overflow-hidden flex flex-col items-center justify-end shadow-[0_-25px_60px_rgba(0,0,0,0.95)]">
            <img
              src="/profile.png"
              alt="Darshan DK"
              className="w-full h-full object-cover object-top rounded-t-full"
            />

            {/* Gradient mask at the bottom to blend seamlessly into the dark background */}
            <div className="absolute bottom-0 inset-x-0 h-16 md:h-24 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="z-10 mt-4 md:mt-6 flex flex-col items-center gap-2">
          <span className="text-[9px] md:text-[10px] font-mono uppercase tracking-[0.3em] md:tracking-[0.35em] text-zinc-400">
            Scroll to explore
          </span>
          <div className="w-[1px] h-6 md:h-8 bg-gradient-to-b from-zinc-500 to-transparent animate-pulse" />
        </div>
      </section>

      {/* 4. INTRO / ABOUT SECTION */}
      <section id="about" className="py-16 md:py-32 px-5 md:px-20 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Side: Massive INTRO Header */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <h2 className="text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tight text-white leading-none">
                INTRO
              </h2>
              <div className="w-12 md:w-16 h-[2px] bg-white mt-6 md:mt-8" />
              <p className="mt-6 md:mt-8 text-xs font-mono uppercase tracking-widest text-zinc-400 leading-relaxed max-w-xs">
                Obsessed with computational performance, clean code aesthetics, and distributed architectures.
              </p>
            </div>

            {/* Right Side: Bio, Tech Pills, Education Card */}
            <div className="lg:col-span-7 space-y-8 md:space-y-12">
              {/* Short Bio Text */}
              <div className="space-y-4 md:space-y-6">
                <p className="text-xl sm:text-2xl md:text-4xl font-light text-zinc-200 leading-snug tracking-tight">
                  I am <span className="font-semibold text-white">Darshan DK</span>, a Computer Science student and software engineer passionate about engineering resilient, scalable systems and visceral interactive experiences.
                </p>
                <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                  My work spans both extremes of the computing stack: from competitive algorithmic optimization and low-latency distributed primitives to highly refined, responsive web interfaces built for high-demand production applications.
                </p>
              </div>

              {/* Tech Stack Pills ("The Stack") */}
              <div className="space-y-4 pt-2 md:pt-4">
                <p className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-400">
                  The Stack &bull; Core Technologies & Frameworks
                </p>
                <div className="flex flex-wrap gap-2 md:gap-2.5">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-zinc-800 bg-zinc-950/80 px-3.5 py-1.5 md:px-4 md:py-2 text-xs font-mono text-zinc-300 hover:border-zinc-500 hover:text-white hover:bg-zinc-900 transition-all cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Marks & Education Card */}
              <div className="p-6 md:p-8 rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900/40 to-zinc-950 backdrop-blur-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-48 h-48 bg-zinc-700/10 blur-[60px] rounded-full pointer-events-none" />

                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 mb-6">
                  <GraduationCap size={16} />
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
                        7.52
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
                        8.20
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
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOCUS AREAS (ACCORDION) */}
      <section id="focus" className="py-16 md:py-32 px-5 md:px-20 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12 md:mb-20">
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight text-white">
              FOCUS AREAS
            </h2>
          </div>

          {/* Accordion Container */}
          <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80">
            {focusAreas.map((area, index) => {
              const isOpen = activeAccordion === index
              return (
                <div key={area.id} className="group transition-colors">
                  {/* Accordion Trigger Header */}
                  <button
                    onClick={() => setActiveAccordion(isOpen ? -1 : index)}
                    className="w-full py-6 md:py-10 flex items-center justify-between text-left focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-4 md:gap-12">
                      <span className="text-xs font-mono text-zinc-400 group-hover:text-white transition-colors">
                        {area.id}
                      </span>
                      <div>
                        <h3 className="text-xl sm:text-2xl md:text-4xl font-bold uppercase tracking-tight text-white group-hover:text-zinc-300 transition-colors">
                          {area.title}
                        </h3>
                        <p className="text-[11px] md:text-xs font-mono uppercase tracking-widest text-zinc-400 mt-1">
                          {area.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Arrow icon rotating 180 degrees */}
                    <div
                      className={`p-2.5 md:p-3 rounded-full border border-zinc-800 group-hover:border-white transition-transform duration-500 shrink-0 ml-4 ${
                        isOpen ? 'rotate-180 bg-white text-black' : 'rotate-0 text-white'
                      }`}
                    >
                      <ChevronDown size={18} />
                    </div>
                  </button>

                  {/* Accordion Content Panel */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      isOpen ? 'max-h-96 opacity-100 pb-8 md:pb-10' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pl-6 md:pl-20 max-w-4xl space-y-4 md:space-y-6">
                      <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                        {area.desc || area.description}
                      </p>

                      {area.skills && area.skills.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {area.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-md text-[10px] md:text-[11px] font-mono uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. SELECTED WORK (PROJECTS GRID) */}
      <section id="projects" className="py-16 md:py-32 px-5 md:px-20 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-14 md:mb-24">
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight text-white">
              SELECTED WORK
            </h2>
          </div>

          {/* Alternating Project Layout */}
          <div className="space-y-20 md:space-y-32">
            {projects.map((project, idx) => {
              const isEven = idx % 2 === 0
              return (
                <div
                  key={project.id}
                  className={`flex flex-col ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } gap-8 lg:gap-16 items-center`}
                >
                  {/* Project Slider Container */}
                  <div className="w-full lg:w-7/12">
                    <ProjectSlider mockups={project.mockups} />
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
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-tight">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className="text-[11px] md:text-xs font-mono uppercase tracking-widest text-zinc-400 mt-1">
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
                          className="text-xs border px-3 py-1 rounded-full border-zinc-800 text-zinc-400 font-mono hover:border-zinc-600 hover:text-zinc-200 transition-colors"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* WINNING MOMENTS & ACHIEVEMENTS */}
      <section id="achievements" className="py-16 md:py-32 px-5 md:px-20 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-12 md:mb-20">
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight text-white">
              WINNING MOMENTS
            </h2>
            <p className="mt-3 md:mt-4 text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] md:tracking-[0.3em] text-zinc-400">
              Hackathons &bull; Technical Competitions &bull; 1st Place Victories
            </p>
          </div>

          {/* 2-Column Grid for Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {/* Card 1: Smart Horizon 2026 */}
            <div className="flex flex-col rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900/40 to-zinc-950 overflow-hidden group hover:border-zinc-600 transition-all duration-500 shadow-2xl">
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                <img
                  src="/achievements/smarthorizon.jpg"
                  alt="1ST PLACE - SMART HORIZON 2026"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/40 text-emerald-400 text-xs font-mono uppercase tracking-wider font-semibold shadow-lg">
                    <Award size={13} />
                    1st Place
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>

              <div className="p-6 md:p-8 flex flex-col justify-between flex-1 space-y-3 md:space-y-4">
                <div className="space-y-2 md:space-y-3">
                  <div className="inline-block text-[11px] md:text-xs font-mono uppercase tracking-widest text-emerald-400/90 font-medium">
                    Agriculture Theme (International Hackathon)
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                    1ST PLACE - SMART HORIZON 2026
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed pt-1">
                    Secured 1st Place at the 48-Hour International Hackathon hosted by New Horizon College of Engineering. Built "CropShift"—an intelligent agricultural platform connecting crop suitability, market demand, and risk analysis. An incredible journey of innovation and problem-solving with Team SQL-X (Yashwin, Nakul, Sahana, Keerthana).
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Technical Bootcamp */}
            <div className="flex flex-col rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900/40 to-zinc-950 overflow-hidden group hover:border-zinc-600 transition-all duration-500 shadow-2xl">
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                <img
                  src="/achievements/bootcamp.jpg"
                  alt="1ST PLACE - TECHNICAL BOOTCAMP"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 backdrop-blur-md border border-amber-500/40 text-amber-400 text-xs font-mono uppercase tracking-wider font-semibold shadow-lg">
                    <Award size={13} />
                    1st Place
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>

              <div className="p-6 md:p-8 flex flex-col justify-between flex-1 space-y-3 md:space-y-4">
                <div className="space-y-2 md:space-y-3">
                  <div className="inline-block text-[11px] md:text-xs font-mono uppercase tracking-widest text-amber-400/90 font-medium">
                    New Horizon College of Engineering
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                    1ST PLACE - TECHNICAL BOOTCAMP
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed pt-1">
                    Developed a reliable wireless emergency alert system designed to improve safety and enable quick responses during critical situations. A proud milestone of innovation and problem-solving, made possible through incredible teamwork with Mohit Bogar and Prasad Bant.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP & CAMPUS INVOLVEMENT */}
      <section id="leadership" className="py-16 md:py-32 px-5 md:px-20 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto space-y-12 md:space-y-16">
          {/* Cinematic Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-end">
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
          </div>

          {/* Leadership Roles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Card 1 (Board Member: Evolve AI Club) */}
            <div className="bg-zinc-900/30 border border-zinc-800 p-6 md:p-8 rounded-2xl hover:bg-zinc-900/50 transition-colors flex flex-col justify-between group">
              <div className="flex items-start justify-between">
                <div className="p-2.5 md:p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-zinc-300 transition-colors">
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

            {/* Card 2 (Board Member: Leo Club) */}
            <div className="bg-zinc-900/30 border border-zinc-800 p-6 md:p-8 rounded-2xl hover:bg-zinc-900/50 transition-colors flex flex-col justify-between group">
              <div className="flex items-start justify-between">
                <div className="p-2.5 md:p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-zinc-300 transition-colors">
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

            {/* Card 3 (Full Width: Media, Creative & Event Management) */}
            <div className="md:col-span-2 bg-zinc-900/30 border border-zinc-800 p-6 md:p-8 rounded-2xl hover:bg-zinc-900/50 transition-colors group space-y-4 md:space-y-6">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="p-2.5 md:p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-zinc-300 transition-colors shrink-0">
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
          </div>
        </div>
      </section>

      {/* 7. FOOTER / CONTACT */}
      <footer id="contact" className="py-16 md:py-32 px-5 md:px-20 relative overflow-hidden bg-[#050505]">
        {/* Ambient background glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[350px] md:w-[800px] h-[200px] md:h-[300px] bg-zinc-800/20 blur-[100px] md:blur-[160px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-12 md:space-y-20 relative z-10">
          {/* Header */}
          <div className="space-y-3 md:space-y-4">
            <h2 className="text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tight text-white leading-none">
              GET IN TOUCH
            </h2>
            <p className="text-sm sm:text-base md:text-xl text-zinc-400 font-light max-w-xl pt-2 md:pt-4">
              Have an intriguing problem to solve, a high-stakes engineering initiative, or want to discuss computer science architectures?
            </p>
          </div>

          {/* Primary Action Button: Message Me */}
          <div>
            <a
              href="mailto:darshandk200620@gmail.com"
              className="inline-flex items-center gap-3 md:gap-4 px-8 py-4 md:px-10 md:py-5 rounded-full bg-white text-black font-black text-xs md:text-sm uppercase tracking-widest hover:bg-zinc-200 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.25)] hover:shadow-[0_0_70px_rgba(255,255,255,0.45)] hover:scale-105 active:scale-95 group"
            >
              <span>Message Me</span>
              <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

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
            ].map((channel) => {
              const Icon = channel.icon
              return (
                <a
                  key={channel.name}
                  href={channel.href}
                  target={channel.isExternal ? '_blank' : undefined}
                  rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                  className="p-5 md:p-6 rounded-xl border border-zinc-800/80 bg-zinc-950/60 hover:bg-zinc-900 hover:border-zinc-600 transition-all duration-300 group flex flex-col justify-between h-32 md:h-36"
                >
                  <div className="flex justify-between items-center text-zinc-400 group-hover:text-white transition-colors">
                    <Icon size={20} />
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div>
                    <span className="text-[10px] md:text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                      {channel.name}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-white group-hover:text-zinc-200 transition-colors mt-0.5 truncate">
                      {channel.handle}
                    </p>
                  </div>
                </a>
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
                className="inline-flex items-center gap-2 hover:text-white transition-colors uppercase tracking-widest"
              >
                <span>Back to top</span>
                <ArrowUp size={14} />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
