import { motion } from 'framer-motion';
import { ACHIEVEMENTS, EXPERIENCE_TIMELINE } from '../data/portfolio';
import { CodeChefLogo, LeetCodeLogo, OrgLogoBadge } from './BrandLogos';

export function ExperienceAndAchievements() {
  return (
    <>
      {/* Experience & Leadership Timeline */}
      <section
        id="experience"
        className="py-20 sm:py-28 border-t border-white/[0.06]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <p className="text-xs font-medium tracking-wide text-violet-300 mb-3">
                05. Experience & Leadership
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white leading-[1.15]">
                Campus leadership & technical programs
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-zinc-400">
                Contributing to developer communities, algorithmic programming culture,
                and national engineering initiatives alongside undergraduate studies.
              </p>
            </motion.div>

            <div className="lg:col-span-8">
              <div className="relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-[5px] before:top-4 before:bottom-4 before:w-px before:bg-white/[0.1]">
                {EXPERIENCE_TIMELINE.map((entry, idx) => (
                  <motion.div
                    key={entry.role}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    {/* Minimal timeline marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-6 sm:-left-8 top-4 w-[11px] h-[11px] rounded-full border ${
                        idx === 0
                          ? 'bg-violet-400 border-violet-300'
                          : 'bg-[#050505] border-zinc-600'
                      }`}
                    />

                    <div className="flex items-start gap-4">
                      <OrgLogoBadge name={`${entry.role} ${entry.organization}`} />

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h3 className="font-display text-lg sm:text-xl font-semibold text-white tracking-tight">
                            {entry.role}
                          </h3>
                          <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                            {entry.period}
                          </span>
                        </div>

                        <p className="mt-1 text-xs sm:text-[13px] text-violet-300/90">
                          {entry.organization}{' '}
                          <span aria-hidden="true" className="text-zinc-600 mx-1">
                            ·
                          </span>{' '}
                          <span className="text-zinc-500">{entry.category}</span>
                        </p>

                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 max-w-2xl">
                          {entry.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements & Competitive Programming */}
      <section
        id="achievements"
        className="py-20 sm:py-28 border-t border-white/[0.06] bg-[#07070A]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl mb-12"
          >
            <p className="text-xs font-medium tracking-wide text-violet-300 mb-3">
              06. Achievements
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white">
              Milestones, certifications & competitive programming
            </h2>
          </motion.div>

          {/* Competitive programming highlight strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#0B0B0F] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-3 text-sm font-medium text-white">
                  <span className="w-9 h-9 rounded-lg inline-flex items-center justify-center bg-[#14141C] border border-white/10">
                    <LeetCodeLogo className="w-4 h-4" />
                  </span>
                  LeetCode
                </span>
                <span className="text-xs text-zinc-500">50 & 100 Days Badges</span>
              </div>
              <div className="mt-6 flex items-baseline gap-8">
                <div>
                  <p className="font-mono text-3xl sm:text-4xl font-medium text-white tabular-nums">
                    1601
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Peak Contest Rating</p>
                </div>
                <div className="h-10 w-px bg-white/[0.08]" />
                <div>
                  <p className="font-mono text-3xl sm:text-4xl font-medium text-zinc-200 tabular-nums">
                    370+
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Problems Solved</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#0B0B0F] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-3 text-sm font-medium text-white">
                  <span className="w-9 h-9 rounded-lg inline-flex items-center justify-center bg-[#14141C] border border-white/10">
                    <CodeChefLogo className="w-5 h-5" />
                  </span>
                  CodeChef
                </span>
                <span className="text-xs text-zinc-500">Problem Solver Gold Badge</span>
              </div>
              <div className="mt-6 flex items-baseline gap-8">
                <div>
                  <p className="font-mono text-3xl sm:text-4xl font-medium text-white tabular-nums">
                    1527
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Peak Contest Rating</p>
                </div>
                <div className="h-10 w-px bg-white/[0.08]" />
                <div>
                  <p className="font-mono text-3xl sm:text-4xl font-medium text-zinc-200 tabular-nums">
                    640+
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Problems Solved</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Structured achievements hairline grid with real organization logos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.07] rounded-2xl overflow-hidden border border-white/[0.08]">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#08080C] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <OrgLogoBadge name={`${item.title} ${item.issuer}`} size="sm" />
                    <p className="text-[11px] font-medium text-violet-300/90 text-right">
                      {item.category}
                    </p>
                  </div>
                  <h3 className="font-display text-base font-semibold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500">{item.issuer}</p>
                </div>
                <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-zinc-400">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
