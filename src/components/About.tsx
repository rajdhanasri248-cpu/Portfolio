import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { CS_FUNDAMENTALS, PROFILE } from '../data/portfolio';

const MARQUEE_ITEMS = [
  'Software Engineering',
  'Applied AI & LLMs',
  'Hybrid Quantum ML',
  'Full-Stack Architecture',
  'Competitive Programming',
  'IEEE Published Research',
];

export function About() {
  return (
    <>
      {/* Subtle architectural marquee divider */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden border-y border-white/[0.06] bg-[#08080B] py-3.5"
      >
        <div className="flex w-max animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center gap-8 pr-8 text-xs font-medium tracking-[0.04em] text-zinc-500 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-1 h-1 rounded-full bg-violet-400/50" />
            </span>
          ))}
        </div>
      </div>

      <section id="about" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Editorial narrative column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-xs font-medium tracking-wide text-violet-300 mb-3">
                01. About Me
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white leading-[1.15]">
                Engineering rigor grounded in research and algorithmic problem solving.
              </h2>
              <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-relaxed text-zinc-400 max-w-2xl">
                <p>
                  I am a third-year Computer Science and Engineering undergraduate at
                  Kalaignar Karunanidhi Institute of Technology (KIT), Coimbatore. My work
                  sits at the intersection of dependable software engineering and applied
                  artificial intelligence — turning ambiguous real-world problems into
                  structured, auditable systems.
                </p>
                <p>
                  Whether architecting deterministic policy gates around LLMs for payment
                  recovery in REVPay, enforcing MCP safety guardrails in Twiggy Genie, or
                  running ablation studies on variational quantum circuits for my IEEE
                  ICSSCA-2026 paper, I prioritize clarity of architecture, measurable
                  validation, and clean code over hype.
                </p>
                <p>
                  Beyond coursework and research, I sharpen core computer science intuition
                  daily through competitive programming and contribute to student tech
                  communities as a Google Student Ambassador, ICPC Regional Ambassador, and
                  E-Cell Additional Secretary.
                </p>
              </div>
            </motion.div>

            {/* Structured education & fundamentals panel (portrait now shines seamlessly in Hero corner) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 rounded-2xl bg-[#0B0B0F] border border-white/[0.08] overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="h-px w-full bg-gradient-to-r from-transparent via-violet-400/50 to-transparent"
              />
              <div className="p-6 sm:p-8 space-y-8">
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-400 mb-3">
                    <GraduationCap className="w-4 h-4 text-violet-300" />
                    <span>Education</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white leading-snug">
                    {PROFILE.education.institution}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-300">
                    {PROFILE.education.degree}
                  </p>
                  <p className="mt-1 font-mono text-xs text-zinc-500 tabular-nums">
                    {PROFILE.education.period} · {PROFILE.education.year}
                  </p>
                </div>

                <div className="h-px bg-white/[0.07]" />

                <div>
                  <p className="text-xs font-medium text-zinc-400 mb-3.5">
                    Core CS Fundamentals
                  </p>
                  <ul className="space-y-2.5">
                    {CS_FUNDAMENTALS.map((subject, idx) => (
                      <li
                        key={subject}
                        className="flex items-baseline justify-between gap-4 text-sm pb-2 border-b border-white/[0.04] last:border-b-0 last:pb-0"
                      >
                        <span className="text-zinc-200">{subject}</span>
                        <span className="font-mono text-[11px] text-zinc-600 tabular-nums">
                          0{idx + 1}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
