import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { RESEARCH_PAPER } from '../data/portfolio';
import { IeeeLogo } from './BrandLogos';

const ARCHITECTURE_STAGES = [
  {
    index: '01',
    title: 'Input Dataset',
    detail: '500-image public dataset across 5 chilli leaf classes',
  },
  {
    index: '02',
    title: 'Lightweight CNN',
    detail: 'Classical spatial feature extraction backbone',
  },
  {
    index: '03',
    title: 'Variational Quantum Circuit',
    detail: '4–8 qubits simulated with PennyLane feature fusion',
  },
  {
    index: '04',
    title: 'Evaluation Protocol',
    detail: 'Stratified 5-fold CV × 3 seeds + qubit/depth ablation',
  },
];

export function Research() {
  const [copied, setCopied] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(RESEARCH_PAPER.bibtex);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="research"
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
            04. Research & Publications
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white">
            Peer-reviewed contribution in hybrid quantum ML
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-[#0B0B0F] border border-white/[0.09] overflow-hidden"
        >
          {/* Violet top hairline */}
          <div
            aria-hidden="true"
            className="h-px w-full bg-gradient-to-r from-transparent via-violet-400/55 to-transparent"
          />

          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Paper details column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-xs text-zinc-400 mb-4">
                  <span className="inline-flex items-center gap-2 text-sky-300 font-medium">
                    <span className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-[#12121A] border border-white/10">
                      <IeeeLogo className="w-4 h-4" />
                    </span>
                    {RESEARCH_PAPER.venue}
                  </span>
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{RESEARCH_PAPER.date}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug tracking-tight">
                  “{RESEARCH_PAPER.title}”
                </h3>

                <p className="mt-3 text-sm font-medium text-zinc-300">
                  {RESEARCH_PAPER.authorship}
                </p>

                <p className="mt-4 text-[15px] leading-relaxed text-zinc-400">
                  {RESEARCH_PAPER.summary}
                </p>

                <div className="mt-6 space-y-3">
                  <p className="text-xs font-medium text-zinc-400">
                    Key Research Contributions
                  </p>
                  <ul className="space-y-2.5">
                    {RESEARCH_PAPER.contributions.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                      >
                        <span className="font-mono text-xs text-violet-300 mt-1 tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-zinc-500">
                  {RESEARCH_PAPER.tags.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={handleCopyBibtex}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-zinc-200 bg-white/[0.04] border border-white/12 rounded-md hover:bg-white/[0.08] hover:border-violet-400/50 transition-colors whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-violet-300" />
                      Copied BibTeX
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy BibTeX
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Hybrid architecture flow diagram */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl bg-[#07070B] border border-white/[0.07] p-6">
              <div>
                <p className="text-xs font-medium text-zinc-300 mb-1">
                  Variational Feature-Fusion Flow
                </p>
                <p className="text-xs text-zinc-500 mb-6">
                  Methodological overview from published study
                </p>

                <div className="relative space-y-3">
                  {/* Subtle vertical connector line */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[15px] top-4 bottom-4 w-px bg-white/[0.09]"
                  />

                  {ARCHITECTURE_STAGES.map((stage, idx) => (
                    <div
                      key={stage.index}
                      className="relative flex items-start gap-4 pl-0"
                    >
                      <span
                        className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-lg font-mono text-[11px] tabular-nums shrink-0 border ${
                          idx === 2
                            ? 'bg-violet-500/15 border-violet-400/45 text-violet-200'
                            : 'bg-[#0E0E14] border-white/10 text-zinc-400'
                        }`}
                      >
                        {stage.index}
                      </span>
                      <div className="pt-0.5 pb-2">
                        <p className="text-sm font-medium text-white">
                          {stage.title}
                        </p>
                        <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                          {stage.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Minimal 4-qubit schematic */}
              <div className="mt-6 pt-5 border-t border-white/[0.07]">
                <svg
                  viewBox="0 0 280 72"
                  className="w-full h-[72px]"
                  role="img"
                  aria-label="Minimal 4-qubit variational quantum circuit schematic"
                >
                  {[12, 28, 44, 60].map((y, idx) => (
                    <g key={y}>
                      <line
                        x1="14"
                        y1={y}
                        x2="268"
                        y2={y}
                        stroke="rgba(255,255,255,0.16)"
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y={y + 3}
                        fill="#71717a"
                        fontSize="8"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        q{idx}
                      </text>
                      {/* Encoding gate */}
                      <rect
                        x="38"
                        y={y - 6}
                        width="32"
                        height="12"
                        rx="2"
                        fill="#111118"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="0.9"
                      />
                      <text
                        x="54"
                        y={y + 2.5}
                        fill="#e4e4e7"
                        fontSize="7"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        RY
                      </text>
                      {/* Variational rotation gate */}
                      <rect
                        x="148"
                        y={y - 6}
                        width="42"
                        height="12"
                        rx="2"
                        fill="rgba(139,92,246,0.16)"
                        stroke="rgba(167,139,250,0.65)"
                        strokeWidth="0.9"
                      />
                      <text
                        x="169"
                        y={y + 2.5}
                        fill="#ddd6fe"
                        fontSize="7"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        U(θ)
                      </text>
                      {/* Measurement dot */}
                      <rect
                        x="228"
                        y={y - 6}
                        width="24"
                        height="12"
                        rx="2"
                        fill="#111118"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="0.9"
                      />
                      <text
                        x="240"
                        y={y + 2.5}
                        fill="#a1a1aa"
                        fontSize="7"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        ⟨Z⟩
                      </text>
                    </g>
                  ))}
                  {/* Entanglement vertical CNOT links */}
                  <line x1="98" y1="12" x2="98" y2="28" stroke="#a78bfa" strokeWidth="1" />
                  <circle cx="98" cy="12" r="2.2" fill="#a78bfa" />
                  <circle cx="98" cy="28" r="4" fill="none" stroke="#a78bfa" strokeWidth="1" />
                  <line x1="114" y1="28" x2="114" y2="44" stroke="#a78bfa" strokeWidth="1" />
                  <circle cx="114" cy="28" r="2.2" fill="#a78bfa" />
                  <circle cx="114" cy="44" r="4" fill="none" stroke="#a78bfa" strokeWidth="1" />
                  <line x1="130" y1="44" x2="130" y2="60" stroke="#a78bfa" strokeWidth="1" />
                  <circle cx="130" cy="44" r="2.2" fill="#a78bfa" />
                  <circle cx="130" cy="60" r="4" fill="none" stroke="#a78bfa" strokeWidth="1" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
