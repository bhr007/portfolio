import { Sparkles, ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function CreativeWorkflow() {
  return (
    <section className="py-24 bg-background relative border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-900/10 border border-violet-800/20 text-xs font-mono text-violet-700 dark:text-violet-400 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            From Raw Footage to Final Story
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {PORTFOLIO_DATA.creativeWorkflow.map((item, idx) => (
            <div key={idx} className="group p-6 rounded-2xl bg-zinc-100 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 flex flex-col items-start gap-4 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-900 transition-all">
              <span className="text-4xl font-mono text-primary/40 font-bold group-hover:text-primary transition-colors">{item.step}</span>
              <h4 className="text-base font-bold text-zinc-900 dark:text-white">{item.title}</h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
