"use client";

import { useState } from "react";
import { Play, Sparkles, Film, Maximize2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function Showreel() {
  const [isPlaying, setIsPlaying] = useState(false);
  const showreel = PORTFOLIO_DATA.showreel;

  const getEmbedUrl = (url: string) => {
    if (!url) return "";
    if (url.includes("embed")) return url;

    let videoId = "";
    if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1]?.split("?")[0];
    } else if (url.includes("watch?v=")) {
      videoId = url.split("watch?v=")[1]?.split("&")[0];
    }

    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : url;
  };

  return (
    <section id="creative" className="py-24 bg-background relative border-t border-zinc-200 dark:border-zinc-900 overflow-hidden transition-colors duration-300">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono text-primary uppercase tracking-widest">
            <Film className="w-3.5 h-3.5" />
            <span>Cinematic Showreel</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white max-w-3xl font-display">
            {showreel.title}
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-base sm:text-lg leading-relaxed font-body">
            {showreel.subtitle}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {showreel.tags.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 rounded bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-[11px] font-mono text-zinc-700 dark:text-zinc-300">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Cinematic Video Player Container */}
        <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-zinc-300 dark:border-zinc-800 bg-zinc-100/60 dark:bg-zinc-900/60 shadow-2xl glow-box aspect-video group">

          {isPlaying ? (
            <div className="w-full h-full flex items-center justify-center bg-black">
              {showreel.videoUrl ? (
                <iframe
                  src={getEmbedUrl(showreel.videoUrl)}
                  className="w-full h-full"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="text-center p-8 space-y-4">
                  <Film className="w-12 h-12 text-primary mx-auto animate-bounce" />
                  <p className="text-zinc-300 font-mono text-sm">Showreel footage container active. Configure `videoUrl` in `portfolio-data.ts` to load stream.</p>
                  <button
                    onClick={() => setIsPlaying(false)}
                    className="px-4 py-2 rounded-lg bg-zinc-800 text-xs font-mono text-white hover:bg-zinc-700 transition-colors"
                  >
                    Back to Poster
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center bg-zinc-900">
              {/* Poster background / gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent z-10" />
              <div className="absolute inset-0 bg-[radial-gradient(#ff6600_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />

              <div className="absolute inset-0 flex flex-col items-center justify-center z-20 space-y-4">
                <button
                  onClick={() => setIsPlaying(true)}
                  className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center shadow-2xl shadow-primary/40 group-hover:scale-110 transition-all duration-300 hover:bg-primary-hover"
                  aria-label="Play Showreel"
                >
                  <Play className="w-8 h-8 fill-current ml-1" />
                </button>
                <div className="text-center">
                  <span className="text-xs font-mono text-primary uppercase tracking-widest">Click to Play Showreel</span>
                  <p className="text-sm font-mono text-zinc-300 mt-1">Runtime: {showreel.duration}</p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
