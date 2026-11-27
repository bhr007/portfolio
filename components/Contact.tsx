"use client";

import { useState } from "react";
import { MailIcon, LinkedinIcon, GithubIcon, SendIcon } from "@/components/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(false);
    setSuccess(true);

    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-background relative border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Let's Connect
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-base leading-relaxed">
              I am open to discussions on research collaborations, AI/ML engineering roles, or innovative product development opportunities.
            </p>

            <div className="space-y-4 pt-4">
              <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300 hover:text-primary transition-colors text-base font-mono">
                <MailIcon className="w-5 h-5 text-primary" />
                {PORTFOLIO_DATA.personal.email}
              </a>
              <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300 hover:text-primary transition-colors text-base font-mono">
                <LinkedinIcon className="w-5 h-5 text-primary" />
                linkedin.com/in/bahauddin-sheik-bahar
              </a>
              <a href={PORTFOLIO_DATA.personal.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300 hover:text-primary transition-colors text-base font-mono">
                <GithubIcon className="w-5 h-5 text-primary" />
                github.com/bhr007
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-zinc-100 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 space-y-6 shadow-2xl transition-colors duration-300">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Name</label>
                  <input type="text" id="name" required className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-200 focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Email</label>
                  <input type="email" id="email" required className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-200 focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Message</label>
                <textarea id="message" required rows={5} className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-200 focus:outline-none focus:border-primary transition-colors" placeholder="Hello Bahar, I'd like to talk about..." />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-primary text-white font-bold flex items-center justify-center gap-2 hover:bg-primary-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
              >
                {loading ? (
                  <span>Sending...</span>
                ) : success ? (
                  "Message Sent!"
                ) : (
                  <>
                    <span>Send Message</span>
                    <SendIcon className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
