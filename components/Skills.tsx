import { CodeIcon, CpuIcon, NetworkIcon, PaletteIcon, BotIcon } from "@/components/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function Skills() {
  const getIcon = (category: string) => {
    switch (category) {
      case "Programming & Development": return <CodeIcon className="w-5 h-5" />;
      case "AI & Research": return <NetworkIcon className="w-5 h-5" />;
      case "Hardware & Systems": return <CpuIcon className="w-5 h-5" />;
      case "Creative & Digital Media": return <PaletteIcon className="w-5 h-5" />;
      default: return <CodeIcon className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-background relative border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-900/10 border border-cyan-900/20 text-xs font-mono text-cyan-700 dark:text-cyan-400 uppercase tracking-widest">
            <BotIcon className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Tech Stack & Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.skills.map((skillGroup, idx) => (
            <div key={idx} className="group p-6 rounded-2xl bg-zinc-100 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-primary/5 glow-box">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-lg bg-zinc-200 dark:bg-zinc-800/80 text-primary group-hover:text-white group-hover:bg-primary transition-all">
                  {getIcon(skillGroup.category)}
                </div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white tracking-wide uppercase">{skillGroup.category}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-md bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300 hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
