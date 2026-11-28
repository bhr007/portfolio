import { NetworkIcon, BeakerIcon, CheckIcon, CpuIcon, ActivityIcon } from "@/components/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function Research() {
  const research = PORTFOLIO_DATA.research;

  return (
    <section id="research" className="py-24 bg-background relative border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/10 dark:bg-emerald-950/40 border border-emerald-700/30 text-xs font-mono text-emerald-800 dark:text-emerald-400 uppercase tracking-widest shadow-sm">
            <BeakerIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Scientific Research Lab</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white font-display">
            AI & Computational Biology Research
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-3xl text-base sm:text-lg font-body">
            Investigating robust generalization, distribution shifts, and uncertainty quantification in protein engineering and computational biology.
          </p>
        </div>

        {/* Main Research Paper Card / Lab Interface with Deep Bottle Green + White + Random Accents */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-emerald-950/10 via-zinc-100/80 to-teal-950/10 dark:from-emerald-950/30 dark:via-zinc-900/40 dark:to-teal-950/20 border border-emerald-800/30 dark:border-emerald-700/30 md:backdrop-blur-2xl shadow-2xl relative overflow-hidden glow-box transition-colors duration-300">

          {/* Ambient Bottle Green Glow Accent */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-teal-600/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Top Lab Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-emerald-900/20 dark:border-emerald-800/30 mb-8 relative z-10">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-emerald-900/10 text-emerald-700 dark:text-emerald-400 border border-emerald-700/30">
                <NetworkIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold uppercase tracking-wider">Active Undergraduate Research</span>
                <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mt-0.5 font-display">{research.title}</h3>
              </div>
            </div>
            <div className="px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-950 border border-emerald-800/30 text-xs font-mono text-zinc-800 dark:text-zinc-200 flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Status: Active Investigation</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">

            {/* Left Column: Motivation & Problem Statement */}
            <div className="lg:col-span-7 space-y-8">

              <div className="space-y-3">
                <h4 className="text-sm font-mono text-emerald-700 dark:text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                  <ActivityIcon className="w-4 h-4 text-emerald-600" /> Research Motivation
                </h4>
                <p className="text-zinc-700 dark:text-zinc-200 text-base leading-relaxed bg-white/90 dark:bg-zinc-950/70 p-6 rounded-2xl border border-emerald-900/20 shadow-sm transition-colors duration-300">
                  {research.motivation}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                  <CpuIcon className="w-4 h-4 text-cyan-500" /> Core Problem Statement
                </h4>
                <p className="text-zinc-700 dark:text-zinc-200 text-base leading-relaxed bg-white/90 dark:bg-zinc-950/70 p-6 rounded-2xl border border-cyan-900/20 shadow-sm transition-colors duration-300">
                  {research.problemStatement}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-mono text-violet-600 dark:text-violet-400 uppercase tracking-widest flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-violet-500" /> Proposed Methodology
                </h4>
                <ul className="space-y-3 bg-white/90 dark:bg-zinc-950/70 p-6 rounded-2xl border border-violet-900/20 shadow-sm transition-colors duration-300">
                  {research.methodology.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                      <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs mt-1 font-bold">0{idx + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Right Column: Datasets, Workflow, Progress */}
            <div className="lg:col-span-5 space-y-6">

              {/* Datasets & Models */}
              <div className="p-6 rounded-2xl bg-white/90 dark:bg-zinc-950/80 border border-emerald-900/20 space-y-4 shadow-sm transition-colors duration-300">
                <h5 className="text-xs font-mono text-amber-600 dark:text-amber-400 uppercase tracking-widest">Datasets & Models</h5>
                <ul className="space-y-2">
                  {research.datasetsAndModels.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-zinc-800 dark:text-zinc-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Experimental Workflow */}
              <div className="p-6 rounded-2xl bg-white/90 dark:bg-zinc-950/80 border border-emerald-900/20 space-y-4 shadow-sm transition-colors duration-300">
                <h5 className="text-xs font-mono text-rose-600 dark:text-rose-400 uppercase tracking-widest">Experimental Workflow</h5>
                <div className="space-y-3">
                  {research.experimentalWorkflow.map((flow, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs font-mono text-zinc-700 dark:text-zinc-300">
                      <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-700/30 font-semibold">Step {idx + 1}</span>
                      <span className="mt-0.5">{flow}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Progress */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-900/10 to-teal-900/10 border border-emerald-600/30 space-y-2 shadow-sm">
                <h5 className="text-xs font-mono text-emerald-700 dark:text-emerald-400 uppercase tracking-widest font-bold">Current Status</h5>
                <p className="text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed font-body">
                  {research.currentProgress}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
