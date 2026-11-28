"use client";

import { useState, useEffect } from "react";
import { MenuIcon, XIcon, TerminalIcon, ArrowUpRightIcon } from "@/components/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Creative", href: "#creative" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Research", href: "#research" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 md:backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800/80 py-4 shadow-2xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a
          href="/"
          className="flex items-center gap-2 text-foreground font-mono font-bold tracking-wider hover:text-primary transition-colors group"
        >
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
            <TerminalIcon className="w-4 h-4" />
          </div>
          <span>{PORTFOLIO_DATA.personal.navbarName}<span className="text-primary">.007</span></span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-foreground transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <a
            href="#contact"
            className="px-4 py-2 text-xs font-mono font-medium rounded-lg bg-primary text-white hover:bg-primary-hover transition-all flex items-center gap-1.5 shadow-lg shadow-primary/20"
          >
            <span>Let's Connect</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 md:backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800 p-6 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-zinc-700 dark:text-zinc-300 hover:text-primary transition-colors py-2 border-b border-zinc-100 dark:border-zinc-900"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full py-3 text-center text-sm font-mono font-medium rounded-lg bg-primary text-white hover:bg-primary-hover transition-all mt-2"
          >
            Let's Connect
          </a>
        </div>
      )}
    </header>
  );
}
