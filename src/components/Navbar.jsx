import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "../data/portfolio.js";
import { useActiveSection } from "../hooks/useActiveSection.js";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(nav.map((item) => item.href.slice(1)));

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 dark:border-line-dark/70 bg-paper/80 dark:bg-surface-dark/80 backdrop-blur-md transition-colors duration-300">
      <nav className="container-page flex h-16 items-center justify-between">
        <a
          href="#hero"
          className="font-mono text-sm font-medium text-ink dark:text-text-dark"
          aria-label={`${profile.name} — home`}
        >
          {initials}
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const isActive = activeId === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`text-sm transition-colors duration-200 ${
                    isActive
                      ? "text-accent"
                      : "text-ink-soft dark:text-text-dark-soft hover:text-accent"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-line dark:border-line-dark text-ink-soft dark:text-text-dark-soft md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="container-page flex flex-col gap-1 border-t border-line dark:border-line-dark py-3 md:hidden">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-2 py-2.5 text-sm text-ink-soft dark:text-text-dark-soft hover:text-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
