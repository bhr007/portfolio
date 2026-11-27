"use client";

import { useState } from "react";
import { Film, ExternalLink, Clock, Layers, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA, CreativeVideoProject } from "@/data/portfolio-data";

export default function CreativePortfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "360° / VR", "Promotional & Commercial", "Social Media", "Travel & Adventure"];

  const filteredProjects = selectedCategory === "All"
    ? PORTFOLIO_DATA.creativeProjects
    : PORTFOLIO_DATA.creativeProjects.filter(p => p.category === selectedCategory);

  return (
    <section className="py-24 bg-background relative border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-900/10 border border-cyan-900/20 text-xs font-mono text-cyan-700 dark:text-cyan-400 uppercase tracking-widest">
              <Film className="w-3.5 h-3.5" />
              <span>Video Production & Editing</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Creative Portfolio
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-xl text-base">
              Immersive 360° VR experiences, high-conversion brand commercials, and dynamic social storytelling.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-white shadow-lg shadow-primary/20 font-semibold"
                    : "bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-300 dark:hover:bg-zinc-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Creative Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project: CreativeVideoProject) => (
            <div
              key={project.id}
              className="group flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-zinc-100 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-primary/10 glow-box"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-zinc-200 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-xs font-mono text-primary">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-3 text-xs font-mono text-zinc-500">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {project.duration}</span>
                    <span>•</span>
                    <span>{project.aspectRatio}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mb-6 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Software used */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.software.map((sw, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded bg-zinc-200 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                    >
                      {sw}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-zinc-300 dark:border-zinc-800/60 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                  <span>Post-Production Grade</span>
                  <span className="text-primary group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Explore Project →
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
