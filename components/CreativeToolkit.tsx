import { Palette, Layers } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function CreativeToolkit() {
  return (
    <section className="py-24 bg-background relative border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-xs font-mono text-zinc-700 dark:text-zinc-300 uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            <span>Creative Arsenal</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Professional Creative Toolkit
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.creativeToolkit.map((tool, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-zinc-100 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-xl hover:shadow-2xl hover:shadow-primary/5">
              <div className="p-3 w-fit rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-primary mb-6">
                <Palette className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">{tool.name}</h3>
              <p className="text-sm font-mono text-primary mb-3">{tool.role}</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
