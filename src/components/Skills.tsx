import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategory,
} from '../data/portfolio';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');

  const visibleSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-violet-300 mb-3">
              02. Technical Skills
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white">
              Core engineering stack
            </h2>
            <p className="mt-3 text-[15px] text-zinc-400">
              Languages, machine learning frameworks, and development tools actively
              applied across production projects, research, and competitive programming.
            </p>
          </div>

          {/* Interactive category filter buttons */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0D0D12] border border-white/[0.08] w-fit"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#050505]' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillCategory"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-white"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Clean hairline skill grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.07] rounded-2xl overflow-hidden border border-white/[0.08]"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-[#08080C] hover:bg-[#0E0E15] transition-colors duration-150 p-6 flex flex-col justify-between min-h-[120px]"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-base font-semibold text-white group-hover:text-violet-200 transition-colors">
                    {skill.name}
                  </h3>
                  <span className="text-[11px] text-zinc-500 whitespace-nowrap">
                    {skill.category}
                  </span>
                </div>
                <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-zinc-400">
                  {skill.context}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
