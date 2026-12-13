"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Tech Stack", href: "#tech" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  const isDark = !mounted || resolvedTheme !== "light";

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "py-3"
          : "py-5"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div
          className={`flex justify-between items-center rounded-2xl px-5 py-3 transition-all duration-300 ${
            scrolled
              ? "glass shadow-lg"
              : "bg-transparent border border-transparent"
          }`}
        >
          <a
            href="#"
            className="text-xl sm:text-2xl font-bold tracking-tighter flex items-center gap-2"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500 shadow-[0_0_12px_rgba(37,99,235,0.55)] dark:shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
            <span className="glow-text">Yashvi.</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7">
            <nav className="flex gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-cyan-400 transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 pl-2 border-l border-slate-300 dark:border-white/10">
              <a
                href="https://github.com/Yashvi-167"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-full hover:bg-slate-200/80 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-cyan-400 transition-colors"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/yashvi-shingala1286b3a0/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-full hover:bg-slate-200/80 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
              >
                <FaLinkedin size={18} />
              </a>

              <button
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className="p-2 rounded-full hover:bg-slate-200/80 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-cyan-400 transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                {mounted ? (
                  isDark ? <Sun size={18} /> : <Moon size={18} />
                ) : (
                  <Sun size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="p-2 rounded-full hover:bg-foreground/10"
              aria-label="Toggle theme"
            >
              {mounted ? (
                isDark ? <Sun size={19} /> : <Moon size={19} />
              ) : (
                <Sun size={19} />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full hover:bg-foreground/10"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="mx-4 mt-2 rounded-2xl glass flex flex-col py-5 px-6 md:hidden gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium hover:text-cyan-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-2 border-t border-foreground/10">
              <a
                href="https://github.com/Yashvi-167"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm font-mono text-cyan-500"
              >
                <FaGithub size={16} /> github.com/Yashvi-167
              </a>
              <a
                href="https://www.linkedin.com/in/yashvi-shingala1286b3a0/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm font-mono text-blue-400"
              >
                <FaLinkedin size={16} /> LinkedIn Profile
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
