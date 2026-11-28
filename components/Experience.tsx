import { BriefcaseIcon, CheckIcon } from "@/components/Icons";
import { PORTFOLIO_DATA, Experience } from "@/data/portfolio-data";

export default function ExperienceSection() {
  const currentRoles = PORTFOLIO_DATA.experience.filter(e => e.type === "Current");
  const previousRoles = PORTFOLIO_DATA.experience.filter(e => e.type === "Previous");

  return (
    <section id="experience" className="py-24 bg-background relative border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-primary/10 border border-primary/20 text-xs font-mono text-primary uppercase tracking-widest">
            <BriefcaseIcon className="w-3.5 h-3.5" />
            <span>Professional Journey</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Experience & Leadership
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-xl text-base">
            Active roles in robotics teams, global freelance media creation, and technical community organizations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Current Roles */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2 pb-4 border-b border-zinc-200 dark:border-zinc-800">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
              <span>Current Roles & Engagements</span>
            </h3>

            <div className="space-y-6">
              {currentRoles.map((exp: Experience, idx: number) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-zinc-100 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/80 md:backdrop-blur-xl space-y-4 shadow-xl glow-box transition-colors duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-bold text-zinc-900 dark:text-white">{exp.role}</h4>
                      <p className="text-sm font-medium text-primary mt-0.5">{exp.organization}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-primary/10 text-primary border border-primary/20 text-xs font-mono">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                        <CheckIcon className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Previous Roles */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2 pb-4 border-b border-zinc-200 dark:border-zinc-800">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-400 dark:bg-zinc-600" />
              <span>Previous Leadership & Experience</span>
            </h3>

            <div className="space-y-6">
              {previousRoles.map((exp: Experience, idx: number) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/20 border border-zinc-200 dark:border-zinc-800/50 md:backdrop-blur-xl space-y-3 transition-colors duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-base font-bold text-zinc-800 dark:text-zinc-200">{exp.role}</h4>
                      <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mt-0.5">{exp.organization}</p>
                    </div>
                    <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
                  </div>

                  <ul className="space-y-1.5">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                        <span className="text-zinc-400 dark:text-zinc-600">▪</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
