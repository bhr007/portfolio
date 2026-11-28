"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRightIcon, GithubIcon, LinkedinIcon, MailIcon, TerminalIcon } from "@/components/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function Hero() {
  const roles = [
    "AI/ML Researcher & Engineer",
    "CSE Undergraduate @ UIU",
    "VR / 360° Video Editor & Creator",
    "Technology Entrepreneur"
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 30 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Editorial Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-8">
            {/* Oversized Cinematic Headline */}
            <div className="space-y-4">
              <h1 className="font-display font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.05]" style={{ fontSize: "var(--text-hero)" }}>
                Exploring <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-amber-200">Possibilities</span>.
              </h1>
              <p className="font-display text-xl sm:text-2xl font-medium text-zinc-700 dark:text-zinc-300 max-w-xl">
                An engineer by curiosity. A creator by instinct.
              </p>
            </div>

            <div className="flex items-center gap-3 text-sm font-mono text-zinc-600 dark:text-zinc-400 h-8 px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
              <TerminalIcon className="w-4 h-4 text-primary shrink-0" />
              <span className="uppercase tracking-widest text-[11px]">Active Focus:</span>
              <span className="text-primary font-semibold animate-fadeIn">
                {roles[currentRoleIndex]}
              </span>
            </div>

            <p className="font-body text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed font-normal">
              {PORTFOLIO_DATA.personal.bio}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#creative" className="px-7 py-4 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-hover transition-all flex items-center gap-2.5 shadow-xl shadow-primary/25">
                <span>Watch Showreel</span>
                <ArrowRightIcon className="w-4 h-4" />
              </a>
              <a href="#projects" className="px-7 py-4 rounded-xl bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 font-semibold text-sm hover:bg-zinc-300 dark:hover:bg-zinc-800 transition-all">
                Explore Engineering
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-900 w-full">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Connect:</span>
              <a href={PORTFOLIO_DATA.personal.github} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors" aria-label="GitHub">
                <GithubIcon className="w-5 h-5" />
              </a>
              <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors" aria-label="LinkedIn">
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="p-2.5 rounded-lg bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors" aria-label="Email">
                <MailIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Portrait */}
          <motion.div
            className="lg:col-span-5 relative flex justify-center perspective-1000"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); }}
          >
            <motion.div
              style={{ rotateX, rotateY }}
              className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden border border-zinc-300 dark:border-zinc-800 shadow-2xl bg-zinc-100 dark:bg-zinc-900"
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-900/10 via-transparent to-primary/10" />

              {/* Orbital Rings */}
              <div className="absolute inset-0 z-0">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                    className="absolute inset-4 rounded-full border border-orange-600/30"
                />
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
                    className="absolute inset-8 rounded-full border border-primary/20"
                />
              </div>

              {/* Portrait */}
              <Image
                src="/hero-portrait.jpg"
                alt={PORTFOLIO_DATA.personal.name}
                width={500}
                height={625}
                priority
                className="w-full h-full object-cover relative z-10"
              />

              {/* Edge treatment / Cinematic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-20" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
