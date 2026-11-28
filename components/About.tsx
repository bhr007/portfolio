import { GraduationCapIcon, CompassIcon } from "@/components/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background relative border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-primary/10 border border-primary/20 text-xs font-mono text-primary uppercase tracking-widest">
            <CompassIcon className="w-3.5 h-3.5" />
            <span>Profile & Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            About Me
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-base sm:text-lg">
            Driven by curiosity, rigorous engineering standards, and the desire to build intelligent systems that solve complex problems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Narrative Bio */}
          <div className="lg:col-span-7 space-y-6 text-zinc-700 dark:text-zinc-300 text-base sm:text-lg leading-relaxed">
            <p>
              I am an undergraduate student in Computer Science & Engineering at <span className="text-zinc-900 dark:text-white font-semibold">United International University (UIU), Bangladesh</span>. My core focus lies at the intersection of artificial intelligence, machine learning research, software engineering, and hardware-software integration.
            </p>
            <p>
              Beyond coursework, I am actively engaged in scientific research exploring protein stability prediction under distribution shifts, building modular full-stack web platforms like <span className="text-primary font-semibold">EarnStackBD</span>, and prototyping AI-powered IoT hardware assistants such as <span className="text-primary font-semibold">CUBIQ</span>.
            </p>
            <p>
              Whether it's designing robust backend architectures, investigating out-of-distribution generalization in computational biology, or leading robotics and digital media teams, I am committed to creating impactful technological products.
            </p>
          </div>

          {/* Education & Academic Record */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-zinc-200/50 dark:bg-zinc-900/60 border border-zinc-300 dark:border-zinc-800 md:backdrop-blur-xl space-y-6 shadow-xl transition-colors duration-300">
              <div className="flex items-center gap-3 pb-4 border-b border-zinc-300 dark:border-zinc-800">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <GraduationCapIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Academic Journey</h3>
                  <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400">Formal education & milestones</p>
                </div>
              </div>

              <div className="space-y-6">
                {PORTFOLIO_DATA.education.map((edu, idx) => (
                  <div key={idx} className="relative pl-6 border-l-2 border-primary/40 space-y-1">
                    <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-primary ring-4 ring-zinc-200 dark:ring-zinc-900 transition-colors duration-300" />
                    <span className="text-xs font-mono text-primary">{edu.period} {edu.gpa ? `• GPA: ${edu.gpa}` : ''}</span>
                    <h4 className="text-base font-bold text-zinc-900 dark:text-white">{edu.degree}</h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
