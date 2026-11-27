import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function Footer() {
  return (
    <footer className="py-12 bg-background border-t border-zinc-200 dark:border-zinc-900 text-center text-zinc-600 dark:text-zinc-500 text-sm transition-colors duration-300">
      <p>&copy; {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name}.</p>
    </footer>
  );
}
