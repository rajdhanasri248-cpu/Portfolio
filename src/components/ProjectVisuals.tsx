import { ArrowRight, Check, Lock, ShieldCheck, Server } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

export function ProjectVisual({ id }: { id: ProjectItem['id'] }) {
  if (id === 'twiggy') {
    return (
      <div className="relative h-full w-full bg-[#090910] p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -left-10 w-48 h-48 rounded-full bg-violet-600/20 blur-[64px]"
        />

        <div className="relative flex items-center justify-between text-[11px] text-zinc-400 pb-3 border-b border-white/[0.07]">
          <span className="font-mono text-zinc-200 flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-violet-300" />
            MCP Server · /mcp
          </span>
          <span className="text-violet-300 font-mono text-[10px]">
            10 Zod Tools
          </span>
        </div>

        {/* 3-tier architecture */}
        <div className="relative my-3.5 grid grid-cols-3 gap-2 items-stretch">
          <div className="rounded-lg bg-white/[0.025] border border-white/[0.08] p-2.5">
            <span className="block font-mono text-[10px] text-zinc-500">Client</span>
            <span className="block text-xs font-medium text-white mt-0.5 truncate">
              Genie Web
            </span>
            <span className="block text-[10px] text-zinc-400 mt-0.5 truncate">
              Chat · Voice
            </span>
          </div>
          <div className="rounded-lg bg-violet-500/12 border border-violet-400/40 p-2.5">
            <span className="block font-mono text-[10px] text-violet-300">Protocol</span>
            <span className="block text-xs font-medium text-white mt-0.5 truncate">
              MCP HTTP
            </span>
            <span className="block text-[10px] text-zinc-300 mt-0.5 truncate">
              HMAC Bearer
            </span>
          </div>
          <div className="rounded-lg bg-white/[0.025] border border-white/[0.08] p-2.5">
            <span className="block font-mono text-[10px] text-zinc-500">Backend</span>
            <span className="block text-xs font-medium text-white mt-0.5 truncate">
              Commerce API
            </span>
            <span className="block text-[10px] text-zinc-400 mt-0.5 truncate">
              SSE lifecycle
            </span>
          </div>
        </div>

        {/* Guardrails summary row */}
        <div className="relative rounded-lg bg-white/[0.02] border border-white/[0.07] px-3 py-2 flex items-center justify-between gap-2 text-[10px] text-zinc-300">
          <span className="inline-flex items-center gap-1.5 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-violet-300" />
            Guardrails
          </span>
          <span className="text-zinc-400 truncate">
            Diet · 7 Allergens · City · Budget · Injection Strip
          </span>
        </div>

        <div className="relative flex items-center justify-between pt-3 border-t border-white/[0.07] text-[11px] text-zinc-400">
          <span className="font-mono text-[10px] text-zinc-300 tabular-nums">
            120 restaurants · 3,000 dishes
          </span>
          <span className="font-mono text-[10px] text-violet-300">
            6 Indian cities
          </span>
        </div>
      </div>
    );
  }

  if (id === 'revpay') {
    return (
      <div className="relative h-full w-full bg-[#09090F] p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-violet-600/18 blur-[64px]"
        />

        {/* Top header line */}
        <div className="relative flex items-center justify-between text-[11px] text-zinc-400 pb-3 border-b border-white/[0.07]">
          <span className="font-mono text-zinc-200">Recovery Pipeline</span>
          <span className="inline-flex items-center gap-1.5 text-violet-300">
            <Lock className="w-3 h-3" />
            Deterministic Gate
          </span>
        </div>

        {/* 4-stage pipeline */}
        <div className="relative my-4 grid grid-cols-2 sm:flex sm:items-stretch gap-2 sm:gap-1.5">
          {[
            { step: '01', name: 'Diagnose', sub: 'LLM classify' },
            { step: '02', name: 'Decide', sub: 'Policy gate' },
            { step: '03', name: 'Execute', sub: 'Razorpay' },
            { step: '04', name: 'Audit', sub: 'DB event log' },
          ].map((node, index) => (
            <div key={node.step} className="flex items-center sm:flex-1 min-w-0 gap-1.5">
              <div
                className={`flex-1 min-w-0 h-full rounded-lg p-2.5 border ${
                  index === 1
                    ? 'bg-violet-500/10 border-violet-400/40'
                    : 'bg-white/[0.025] border-white/[0.08]'
                }`}
              >
                <span className="block font-mono text-[10px] text-zinc-500 tabular-nums">
                  {node.step}
                </span>
                <span className="block text-xs font-medium text-white mt-0.5 truncate">
                  {node.name}
                </span>
                <span className="block text-[10px] text-zinc-400 mt-0.5 truncate">
                  {node.sub}
                </span>
              </div>
              {index < 3 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden sm:block w-3 h-3 text-zinc-600 shrink-0"
                />
              )}
            </div>
          ))}
        </div>

        {/* Policy invariants footer */}
        <div className="relative flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.07] text-[11px] text-zinc-400">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-zinc-300">
              <ShieldCheck className="w-3.5 h-3.5 text-violet-300" />
              Signed webhooks
            </span>
            <span className="text-zinc-600">·</span>
            <span>Unique event IDs</span>
          </div>
          <span className="font-mono text-[10px] text-zinc-500">
            Zero LLM fund access
          </span>
        </div>
      </div>
    );
  }

  if (id === 'brainplot') {
    const habitGrid = [
      1, 1, 0, 1, 1, 1, 1,
      1, 0, 1, 1, 1, 1, 0,
      1, 1, 1, 1, 0, 1, 1,
      1, 1, 1, 1, 1, 1, 1,
    ];
    return (
      <div className="relative h-full w-full bg-[#09090E] p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-violet-500/14 blur-[60px]"
        />

        <div className="relative flex items-center justify-between text-[11px] text-zinc-400 pb-3 border-b border-white/[0.07]">
          <span className="font-mono text-zinc-200">Daily Workspace</span>
          <span className="text-zinc-500">Tasks · Habits · Journal</span>
        </div>

        <div className="relative my-4 grid grid-cols-12 gap-3.5 items-stretch">
          {/* Task list miniature */}
          <div className="col-span-7 rounded-lg bg-white/[0.025] border border-white/[0.07] p-3 space-y-2">
            {[
              { label: 'Graph algorithms set', done: true },
              { label: 'Quantum CNN notes', done: true },
              { label: 'Review API schema', done: false },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-[11px]">
                <span
                  className={`w-3.5 h-3.5 rounded flex items-center justify-center shrink-0 ${
                    item.done
                      ? 'bg-violet-400/20 text-violet-300'
                      : 'border border-white/15'
                  }`}
                >
                  {item.done && <Check className="w-2.5 h-2.5" />}
                </span>
                <span
                  className={`truncate ${
                    item.done ? 'text-zinc-400 line-through' : 'text-zinc-200'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Consistency grid */}
          <div className="col-span-5 rounded-lg bg-white/[0.025] border border-white/[0.07] p-3 flex flex-col justify-between">
            <span className="text-[10px] text-zinc-400 mb-2">Study rhythm</span>
            <div className="grid grid-cols-7 gap-1">
              {habitGrid.map((filled, idx) => (
                <span
                  key={idx}
                  className={`aspect-square rounded-[2px] ${
                    filled ? 'bg-violet-400/65' : 'bg-white/[0.06]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-between pt-3 border-t border-white/[0.07] text-[11px] text-zinc-400">
          <span>Checkpoint-based yearly goals</span>
          <span className="font-mono text-[10px] text-violet-300">Mood journal</span>
        </div>
      </div>
    );
  }

  if (id === 'microguard') {
    return (
      <div className="relative h-full w-full bg-[#08090E] p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-10 w-44 h-44 rounded-full bg-violet-600/14 blur-[64px]"
        />

        <div className="relative flex items-center justify-between text-[11px] text-zinc-400 pb-3 border-b border-white/[0.07]">
          <span className="font-mono text-zinc-200">Sensor Telemetry View</span>
          <span className="text-zinc-500">Conceptual UI</span>
        </div>

        {/* Crisp telemetry SVG chart */}
        <div className="relative my-3 rounded-lg bg-white/[0.02] border border-white/[0.07] p-3">
          <svg
            viewBox="0 0 360 96"
            className="w-full h-24 overflow-visible"
            role="img"
            aria-label="Conceptual IoT sensor monitoring curve with threshold line"
          >
            {/* Grid lines */}
            <line x1="0" y1="22" x2="360" y2="22" stroke="rgba(167,139,250,0.35)" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="0" y1="54" x2="360" y2="54" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <line x1="0" y1="84" x2="360" y2="84" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            {/* Area fill */}
            <path
              d="M0,74 L35,68 L70,71 L105,58 L140,62 L175,44 L210,32 L245,49 L280,55 L315,46 L360,52 L360,94 L0,94 Z"
              fill="url(#microGrad)"
            />
            {/* Signal line */}
            <path
              d="M0,74 L35,68 L70,71 L105,58 L140,62 L175,44 L210,32 L245,49 L280,55 L315,46 L360,52"
              fill="none"
              stroke="#c4b5fd"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <circle cx="210" cy="32" r="3.5" fill="#8b5cf6" stroke="#ffffff" strokeWidth="1.5" />
            <defs>
              <linearGradient id="microGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(139,92,246,0.28)" />
                <stop offset="100%" stopColor="rgba(139,92,246,0)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.07] text-[11px]">
          <div>
            <span className="block text-zinc-500 text-[10px]">Ingestion</span>
            <span className="text-zinc-200 font-medium">REST APIs</span>
          </div>
          <div>
            <span className="block text-zinc-500 text-[10px]">Analysis</span>
            <span className="text-zinc-200 font-medium">ML Thresholds</span>
          </div>
          <div className="text-right">
            <span className="block text-zinc-500 text-[10px]">Alerts</span>
            <span className="text-violet-300 font-medium">Structured</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#08080D] p-5 sm:p-6 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-0 w-52 h-44 rounded-full bg-violet-500/16 blur-[70px]"
      />

      <div className="relative flex items-center justify-between text-[11px] text-zinc-400 pb-3 border-b border-white/[0.07]">
        <span className="font-mono text-zinc-200">Cardiac Waveform Study</span>
        <span className="text-zinc-500">Research Visual</span>
      </div>

      {/* Realistic stylized ECG P-Q-R-S-T waveform */}
      <div className="relative my-3 rounded-lg bg-white/[0.02] border border-white/[0.07] p-3">
        <svg
          viewBox="0 0 380 96"
          className="w-full h-24 overflow-visible"
          role="img"
          aria-label="Conceptual ECG P-Q-R-S-T cardiac waveform illustration"
        >
          {/* subtle millimeter grid */}
          {[24, 48, 72].map((y) => (
            <line key={y} x1="0" y1={y} x2="380" y2={y} stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
          ))}
          {[76, 152, 228, 304].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="96" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
          ))}
          <path
            d="M0,58 L28,58 Q36,48 44,58 L60,58 L66,64 L74,16 L82,78 L88,58 L104,58 Q116,42 128,58 L168,58 Q176,48 184,58 L200,58 L206,64 L214,16 L222,78 L228,58 L244,58 Q256,42 268,58 L308,58 Q316,48 324,58 L340,58 L346,64 L354,16 L362,78 L368,58 L380,58"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* subtle QRS focus bracket */}
          <rect x="200" y="10" width="32" height="74" rx="4" fill="rgba(167,139,250,0.07)" stroke="rgba(167,139,250,0.35)" strokeDasharray="3 3" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative flex items-center justify-between pt-3 border-t border-white/[0.07] text-[11px] text-zinc-400">
        <span>Signal preprocessing · Segmentation</span>
        <span className="font-mono text-[10px] text-violet-300">Deep Learning</span>
      </div>
    </div>
  );
}
