import React, { useState, useEffect, useRef } from 'react'
import { profileData } from '../data/portfolioData'
import { 
  ArrowRight, 
  FileDown, 
  Phone, 
  Layers, 
  Zap,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react'
import { GithubIcon, GmailIcon } from './SocialIcons'
import confetti from 'canvas-confetti'

export const Hero: React.FC = () => {
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 })
  // Detect touch/pointer capability — disable 3D tilt on touch-primary devices
  const isTouchDevice = useRef(
    typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches
  )

  // Typewriter effect
  useEffect(() => {
    const currentTitle = profileData.titles[titleIndex]
    const typingSpeed = isDeleting ? 35 : 75

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentTitle) {
        setTimeout(() => setIsDeleting(true), 1800)
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false)
        setTitleIndex((prev) => (prev + 1) % profileData.titles.length)
      } else {
        setDisplayText(
          isDeleting
            ? currentTitle.substring(0, displayText.length - 1)
            : currentTitle.substring(0, displayText.length + 1)
        )
      }
    }, typingSpeed)

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, titleIndex])

  // Mouse tilt for 3D card — throttled with requestAnimationFrame, disabled on touch devices
  const animFrameId = useRef<number | null>(null)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    if (animFrameId.current) cancelAnimationFrame(animFrameId.current)
    animFrameId.current = requestAnimationFrame(() => {
      setMouseOffset({ x: x * 12, y: -y * 12 })
    })
  }

  const handleMouseLeave = () => {
    if (animFrameId.current) cancelAnimationFrame(animFrameId.current)
    setMouseOffset({ x: 0, y: 0 })
  }

  const handleDownloadCV = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ffffff', '#a1a1aa', '#52525b', '#000000']
    })
  }

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            
            {/* Status & Identity Pills */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-5">
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-zinc-900/90 text-zinc-900 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-800 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20" />
                <span>{profileData.status}</span>
              </div>

              {/* Location Pill */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-white/90 dark:bg-zinc-900/60 text-zinc-700 dark:text-zinc-400 border border-zinc-300/80 dark:border-zinc-800/80 shadow-2xs">
                <span className="text-xs">🇻🇳</span>
                <span>Ho Chi Minh City, VN</span>
              </div>
            </div>

            {/* Headline / Engineering Authority Name */}
            <div className="relative mb-3.5 w-full">
              {/* Subtle ambient backlight glow */}
              <div 
                aria-hidden="true" 
                className="absolute -top-4 -left-6 w-72 sm:w-96 max-w-[90vw] h-28 bg-gradient-to-r from-zinc-200/40 via-zinc-300/30 to-zinc-200/40 dark:from-white/5 dark:via-zinc-300/10 dark:to-white/5 blur-3xl rounded-full pointer-events-none -z-10" 
              />

              {/* Eyebrow Label */}
              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold tracking-wider uppercase text-zinc-600 dark:text-zinc-400 mb-2">
                <span className="w-5 h-px bg-zinc-400 dark:bg-zinc-600" />
                <span>Full-Stack Developer</span>
              </div>

              {/* Main Name: Deep Ink Black in Light Mode, Titanium Metallic Gradient in Dark Mode */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-zinc-950 dark:text-white flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="text-zinc-950 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-b dark:from-white dark:via-zinc-100 dark:to-zinc-400 drop-shadow-xs dark:drop-shadow-[0_4px_24px_rgba(255,255,255,0.06)]">
                  {profileData.name}
                </span>

                {/* Verified Developer Badge */}
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-white dark:bg-zinc-800/90 text-zinc-900 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700 shadow-xs align-middle">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 stroke-[2.5]" />
                  <span className="text-[11px] font-bold">Verified</span>
                </span>
              </h1>
            </div>

            {/* Animated Typewriter Subheading with Command Prompt Box */}
            <div className="h-10 sm:h-12 flex items-center mb-5 min-w-0 w-full">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-300 dark:border-zinc-800 shadow-2xs font-mono text-sm sm:text-base text-zinc-800 dark:text-zinc-300 max-w-full">
                <span className="text-zinc-500 dark:text-zinc-500 mr-2 shrink-0 font-bold">&gt;</span>
                <span className="text-zinc-950 dark:text-white font-bold truncate">{displayText}</span>
                <span className="w-1.5 h-4 sm:h-5 bg-black dark:bg-white ml-1 inline-block animate-pulse shrink-0" />
              </div>
            </div>

            {/* Short Bio / Value Proposition with High Contrast */}
            <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 max-w-2xl leading-relaxed mb-6 font-normal">
              {profileData.shortBio}
            </p>

            {/* 3 Trust Badges (Proof of Reliability & Craftsmanship) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5 w-full mb-8">
              <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 shadow-xs flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 flex items-center justify-center shrink-0">
                  <Zap className="w-3.5 h-3.5 stroke-[2.2]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-zinc-950 dark:text-zinc-100 truncate">Performance First</div>
                  <div className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 truncate">Sub-second load & 60 FPS</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 shadow-xs flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 stroke-[2.2]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-zinc-950 dark:text-zinc-100 truncate">Clean Architecture</div>
                  <div className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 truncate">Strict TypeScript & Modular</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 shadow-xs flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 flex items-center justify-center shrink-0">
                  <Layers className="w-3.5 h-3.5 stroke-[2.2]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-zinc-950 dark:text-zinc-100 truncate">End-to-End Delivery</div>
                  <div className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 truncate">Web, Mobile & Cloud APIs</div>
                </div>
              </div>
            </div>

            {/* Action Buttons - High Contrast Black & White */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 px-5 py-3.5 sm:py-3 sm:px-6 rounded-xl font-bold text-sm text-white dark:text-black bg-black dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all duration-200 shadow-md shadow-black/10 dark:shadow-white/5 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-center"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </a>

              <a
                href={profileData.cvUrl}
                download="Tran-Van-Cuong-CV.pdf"
                onClick={handleDownloadCV}
                className="flex items-center justify-center gap-2 px-5 py-3.5 sm:py-3 sm:px-6 rounded-xl font-bold text-sm text-zinc-900 dark:text-zinc-200 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-300 dark:border-zinc-700/80 shadow-sm transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0 text-center"
              >
                <FileDown className="w-4 h-4 stroke-[2]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="flex items-center justify-center px-4 py-3 rounded-xl font-semibold text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors text-center"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links & Highlights */}
            <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800/80 w-full flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Connect:
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={profileData.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub Profile"
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors border border-zinc-200 dark:border-zinc-800"
                    title="GitHub Profile"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={`tel:${profileData.phone}`}
                    aria-label="Call Phone"
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black hover:border-black dark:hover:border-white border border-zinc-200 dark:border-zinc-800 transition-all"
                    title={`Call: ${profileData.phone}`}
                  >
                    <Phone className="w-4 h-4 stroke-[2]" />
                  </a>
                  <a
                    href={`mailto:${profileData.email}`}
                    aria-label="Email Me"
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black hover:border-black dark:hover:border-white border border-zinc-200 dark:border-zinc-800 transition-all"
                    title={`Gmail: ${profileData.email}`}
                  >
                    <GmailIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Sleek Monochrome 3D Interactive Card */}
          <div className="lg:col-span-5 flex justify-center items-center">
            {/* Outer wrapper provides safe padding so the badges don't overflow the viewport */}
            <div className="w-full max-w-md px-6 sm:px-8 lg:px-0">
              <div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  transform: `perspective(1000px) rotateX(${mouseOffset.y}deg) rotateY(${mouseOffset.x}deg)`,
                  transition: 'transform 0.15s ease-out',
                  willChange: 'transform',
                }}
                className="relative w-full cursor-pointer select-none"
              >
                {/* Subtle ambient shadow (No rainbow colors) */}
                <div className="absolute -inset-1 bg-gradient-to-b from-zinc-700/20 to-zinc-900/40 rounded-3xl blur-xl opacity-50" />

                {/* Main 3D Card - Deep Black & White */}
                <div className="relative rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl p-5 sm:p-6 backdrop-blur-xl">
                  
                  {/* Window Header */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-2xs" />
                      <span className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-2xs" />
                      <span className="w-3 h-3 rounded-full bg-[#27c93f] shadow-2xs" />
                      <span className="text-xs font-mono text-zinc-700 dark:text-zinc-400 font-semibold ml-2">
                        developer.config.ts
                      </span>
                    </div>
                  </div>

                  {/* Code Snippet - High Contrast Technical Typography */}
                  <div className="font-mono text-xs sm:text-sm leading-relaxed text-zinc-900 dark:text-zinc-200 space-y-1.5 mb-6">
                    <p>
                      <span className="text-zinc-600 dark:text-zinc-400 font-bold">const</span>{' '}
                      <span className="text-zinc-950 dark:text-white font-bold">developer</span> = &#123;
                    </p>
                    <p className="pl-4">
                      <span className="text-zinc-600 dark:text-zinc-400 font-semibold">name:</span>{' '}
                      <span className="text-zinc-950 dark:text-zinc-100 font-semibold">"{profileData.name}"</span>,
                    </p>
                    <p className="pl-4">
                      <span className="text-zinc-600 dark:text-zinc-400 font-semibold">role:</span>{' '}
                      <span className="text-zinc-950 dark:text-zinc-100 font-semibold">"Full-Stack Developer"</span>,
                    </p>
                    <p className="pl-4">
                      <span className="text-zinc-600 dark:text-zinc-400 font-semibold">exp:</span>{' '}
                      <span className="text-zinc-950 dark:text-white font-bold">{profileData.stats.yearsExperience}</span>,
                    </p>
                    <p className="pl-4">
                      <span className="text-zinc-600 dark:text-zinc-400 font-semibold">loves:</span> [
                      <span className="text-zinc-800 dark:text-zinc-300 font-medium">"Clean Code"</span>,{' '}
                      <span className="text-zinc-800 dark:text-zinc-300 font-medium">"Speed"</span>,{' '}
                      <span className="text-zinc-800 dark:text-zinc-300 font-medium">"UX"</span>],
                    </p>
                    <p className="pl-4">
                      <span className="text-zinc-600 dark:text-zinc-400 font-semibold">readyToWork:</span>{' '}
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">true</span>
                    </p>
                    <p>&#125;;</p>
                  </div>

                  {/* Status & Live Metrics */}
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
                    <div className="p-3.5 rounded-xl bg-zinc-100/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors">
                      <div className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400 font-medium mb-1">
                        <Zap className="w-3.5 h-3.5 text-zinc-950 dark:text-zinc-100 stroke-[2.2]" />
                        <span>Projects Delivered</span>
                      </div>
                      <div className="text-2xl font-black text-zinc-950 dark:text-white font-mono">
                        {profileData.stats.projectsCompleted}+
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-100/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors">
                      <div className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400 font-medium mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-zinc-950 dark:text-zinc-100 stroke-[2.2]" />
                        <span>Years Experience</span>
                      </div>
                      <div className="text-2xl font-black text-zinc-950 dark:text-white font-mono">
                        {profileData.stats.yearsExperience} Year
                      </div>
                    </div>
                  </div>

                </div>

                {/* Floating Badge 1: Top Right — hidden on very small screens, shown sm+ */}
                <div className="hidden sm:flex absolute -top-4 -right-4 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-zinc-900/95 border border-zinc-200 dark:border-zinc-800 shadow-xl items-center gap-2.5 hover:scale-105 transition-transform backdrop-blur-md">
                  <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 flex items-center justify-center">
                    <Layers className="w-4 h-4 stroke-[2.2]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-zinc-500">Architecture</span>
                    <span className="text-xs font-bold text-zinc-900 dark:text-white">Microservices &amp; SSR</span>
                  </div>
                </div>

                {/* Floating Badge 2: Bottom Left — hidden on very small screens, shown sm+ */}
                <div className="hidden sm:flex absolute -bottom-4 -left-4 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-zinc-900/95 border border-zinc-200 dark:border-zinc-800 shadow-xl items-center gap-2.5 hover:scale-105 transition-transform backdrop-blur-md">
                  <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 stroke-[2.2]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-zinc-500">Quality</span>
                    <span className="text-xs font-bold text-zinc-900 dark:text-white">Pixel-Perfect UI</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
