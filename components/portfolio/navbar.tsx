"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import type { NavigationItem } from "@/lib/portfolio-content";
import { cn } from "@/lib/utils";

interface NavbarProps {
  items: NavigationItem[];
  activeSection: string;
  scrolled: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ items, activeSection, scrolled, isDark, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-10">
      <div
        className={cn(
          "mx-auto max-w-7xl rounded-full border px-4 py-3 transition-all duration-300 sm:px-6",
          scrolled
            ? "surface-card-strong border-white/12"
            : "border-white/6 bg-white/[0.02] backdrop-blur-md",
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/6 ring-1 ring-white/10">
              <span className="text-sm font-semibold tracking-[0.24em] text-white">ML</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-medium text-white">Mukesh Lohumi</div>
              <div className="text-xs uppercase tracking-[0.22em] text-slate-400">
                AI Engineer
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "rounded-full px-4 py-2 text-sm text-slate-300",
                  activeSection === item.id
                    ? "bg-white/[0.08] text-white"
                    : "hover:bg-white/[0.04] hover:text-white",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08]"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            <a
              href="#contact"
              className="hidden rounded-full button-secondary px-4 py-2 text-sm text-white sm:inline-flex"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white lg:hidden"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="mx-auto mt-3 max-w-7xl rounded-[28px] surface-card-strong p-4 lg:hidden"
        >
          <nav className="grid gap-2">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm text-slate-300",
                  activeSection === item.id
                    ? "bg-white/[0.08] text-white"
                    : "hover:bg-white/[0.04] hover:text-white",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </motion.div>
      ) : null}
    </header>
  );
}
