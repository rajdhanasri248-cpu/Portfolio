import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Box,
  Download,
  Eye,
  Github,
  Linkedin,
  Move3d,
} from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../data/portfolio';
import { Intro3DScene } from './Intro3DScene';
import { LeetCodeLogo } from './BrandLogos';

export function Hero() {
  const [inspectMode, setInspectMode] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="relative bg-[#050505] overflow-x-clip">
      {/* Full-viewport interactive 3D introduction stage */}
      <div className="relative w-full min-h-[100svh] flex items-center overflow-hidden">
        {/* Isolated WebGL canvas mount (no backdrop-filter overlays over canvas) */}
        <div className="absolute inset-0 z-0">
          <Intro3DScene inspectMode={inspectMode} offsetX={true} />
        </div>

        {/* Left legibility scrim for crisp WCAG AA contrast while keeping 3D sculpture open */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[62%] z-[1] transition-opacity duration-500 ${
            inspectMode ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            background:
              'linear-gradient(90deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.72) 52%, rgba(5,5,5,0) 100%)',
          }}
        />

        {/* Seamless dark-background portrait integrated into the bottom-right corner */}
        <AnimatePresence>
          {!inspectMode && !imgError && (
            <motion.div
              key="corner-portrait"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute bottom-0 right-0 sm:right-2 lg:right-6 xl:right-12 z-[2] flex items-end justify-end select-none"
            >
              {/* Soft edge-feathered container so the portrait melts straight into the dark web canvas with zero box frame */}
              <div
                className="relative w-[220px] sm:w-[290px] md:w-[330px] lg:w-[390px] xl:w-[440px] aspect-[3/4]"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 70% 80% at 55% 68%, #000 52%, rgba(0,0,0,0.45) 74%, transparent 95%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 70% 80% at 55% 68%, #000 52%, rgba(0,0,0,0.45) 74%, transparent 95%)',
                }}
              >
                <img
                  src={PROFILE.portraitPath}
                  alt="Dhanasri R. portrait integrated into the hero background"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-[50%_22%] scale-[1.08]"
                />
                {/* Soft bottom dissolve into the #050505 page floor */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(5,5,5,0) 0%, rgba(5,5,5,0.68) 70%, #050505 100%)',
                  }}
                />
                {/* Gentle left edge feather so her shoulder merges naturally into the 3D scene */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-24"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0) 100%)',
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle bottom fade into page canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-[3]"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,5,5,0) 0%, rgba(5,5,5,0.88) 82%, #050505 100%)',
          }}
        />

        {/* Foreground welcoming intro copy */}
        <div className="relative z-10 w-full mx-auto max-w-6xl px-5 sm:px-8 pt-24 pb-36 sm:pb-28 pointer-events-none">
          <AnimatePresence>
            {!inspectMode && (
              <motion.div
                key="hero-copy"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-lg lg:max-w-xl pointer-events-auto"
              >
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] text-zinc-300 tracking-wide mb-5">
                  <span className="text-violet-300 font-medium">
                    Thanks for checking out my portfolio
                  </span>
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                  <span>Coimbatore, India</span>
                </p>

                <h1 className="text-[clamp(2.5rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white">
                  Hi, I’m{' '}
                  <span className="bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
                    Dhanasri.
                  </span>
                </h1>

                <p className="mt-4 font-display text-lg sm:text-xl font-medium text-zinc-200 leading-snug">
                  Building Intelligent Systems. Solving Real Problems.
                </p>

                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-zinc-300/90 max-w-md lg:max-w-lg">
                  Third-year Computer Science Engineering student at KIT Coimbatore,
                  IEEE-published researcher in hybrid quantum-classical ML, and builder
                  of scalable software systems.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#050505] bg-white rounded-md hover:bg-violet-100 transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Explore My Work
                    <ArrowDownRight className="w-4 h-4" />
                  </a>
                  <a
                    href={PROFILE.resumePath}
                    download="Dhanasri_R_Resume.pdf"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-zinc-100 bg-[#0D0D14]/90 border border-white/15 rounded-md hover:border-violet-400/60 hover:bg-[#14141F] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4 text-violet-300" />
                    Download Resume
                  </a>
                </div>

                {/* Social icon links */}
                <div className="mt-8 flex items-center gap-6 text-sm text-zinc-300">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="#achievements"
                    aria-label="View LeetCode competitive programming stats"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors whitespace-nowrap"
                  >
                    <LeetCodeLogo className="w-4 h-4" />
                    <span>LeetCode</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sleek bottom-center 3D control dock (solid rgba surface, no backdrop-filter over WebGL) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-2 py-1.5 rounded-lg bg-[#0D0D14]/92 border border-white/12 shadow-xl whitespace-nowrap">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 text-[11px] text-zinc-400 border-r border-white/10">
            <Move3d className="w-3.5 h-3.5 text-violet-300" />
            Drag to rotate 3D core
          </span>
          <button
            type="button"
            onClick={() => setInspectMode((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-white hover:bg-white/10 transition-colors"
          >
            {inspectMode ? (
              <>
                <Eye className="w-3.5 h-3.5 text-violet-300" />
                Show Introduction
              </>
            ) : (
              <>
                <Box className="w-3.5 h-3.5 text-violet-300" />
                Inspect 3D View
              </>
            )}
          </button>
        </div>
      </div>

      {/* Full-width verified proof strip below the 3D hero */}
      <div className="relative z-10 border-t border-white/[0.08] bg-[#060609]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-9 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-2xl sm:text-[28px] font-medium tracking-tight text-white tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-200">{metric.label}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
