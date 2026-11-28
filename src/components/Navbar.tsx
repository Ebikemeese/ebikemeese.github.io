import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../constants/index";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaGithub, FaEnvelope } from "react-icons/fa";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

const drawerVariants = {
  hidden: { x: "100%" },
  visible: {
    x: "0%",
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 30,
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
  exit: {
    x: "100%",
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 35,
    },
  },
};

const linkVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { ease: [0.25, 1, 0.5, 1] as const, duration: 0.35 },
  },
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shortcutLabel, setShortcutLabel] = useState("Ctrl+B");
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    if (
      typeof navigator !== "undefined" &&
      /Mac|iPod|iPhone|iPad/.test(navigator.userAgent)
    ) {
      setShortcutLabel("⌘B");
    }
  }, []);

  // Toggle drawer with Ctrl/Cmd+B, toggle theme with T (outside inputs), close drawer on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      } else if (
        !isTyping &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        e.key.toLowerCase() === "t"
      ) {
        toggleTheme();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleTheme]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background page scrolling when drawer is open while allowing internal drawer scrolling
  useEffect(() => {
    const preventScroll = (e: Event) => {
      if (!isOpen) return;
      const drawer = document.getElementById("nav-drawer-content");
      if (drawer && drawer.contains(e.target as Node)) {
        return;
      }
      e.preventDefault();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      window.addEventListener("wheel", preventScroll, { passive: false });
      window.addEventListener("touchmove", preventScroll, { passive: false });
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <>
      <nav
        className={`w-full flex items-center transition-all duration-300 ${
          scrolled
            ? "py-3.5 bg-white/80 dark:bg-[#070913]/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-purple-400/15 shadow-sm dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="w-full flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex nav-hover-btn items-center gap-2 text-slate-900 dark:text-white group relative font-semibold font-display uppercase text-sm sm:text-base"
            data-cursor="pointer"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-600/10 dark:bg-purple-500/20 text-indigo-600 dark:text-cyan-400 font-mono text-sm font-bold transition-transform duration-700 group-hover:rotate-[360deg]">
              ∑
            </span>

            <div className="relative w-32 h-6 overflow-hidden">
              <div className="absolute inset-0 flex items-center transition-all duration-500 group-hover:-translate-x-10 group-hover:opacity-0">
                Code by Ese
              </div>
              <div className="absolute inset-0 flex items-center translate-x-10 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                Ebikeme Ese
              </div>
            </div>
          </a>

          {/* Desktop Quick Links */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navLinks.slice(1, 8).map((nav) => (
              <a
                key={nav.id}
                href={`#${nav.id}`}
                className="nav-hover-btn text-xs font-medium whitespace-nowrap text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                data-cursor="pointer"
              >
                {nav.title}
              </a>
            ))}
          </div>

          {/* Right Controls: Theme Toggle + Menu Drawer Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-purple-400/20 text-slate-700 dark:text-slate-200 hover:border-indigo-500/40 dark:hover:border-cyan-400/40 shadow-sm transition-colors cursor-pointer"
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme (Shortcut: T)`}
              title={`Switch to ${isDark ? "light" : "dark"} theme (Shortcut: T)`}
              data-cursor="pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-1.5"
                  >
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span className="hidden sm:inline font-mono text-[11px] font-medium">
                      Light
                    </span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-1.5"
                  >
                    <Moon className="w-4 h-4 text-indigo-600" />
                    <span className="hidden sm:inline font-mono text-[11px] font-medium">
                      Dark
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <span
              className="hidden sm:inline-flex items-center justify-center px-2 py-1 text-[10px] font-mono font-semibold text-indigo-700 dark:text-purple-200 bg-indigo-500/10 dark:bg-purple-500/15 border border-indigo-500/20 dark:border-purple-400/30 rounded-lg"
              title={`Press ${shortcutLabel} to toggle navigation menu`}
            >
              {shortcutLabel}
            </span>

            <button
              type="button"
              onClick={toggleMenu}
              className="w-9 h-9 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-purple-400/20 text-slate-800 dark:text-white hover:text-indigo-600 dark:hover:text-cyan-400 hover:border-indigo-500/40 dark:hover:border-cyan-400/40 transition-all duration-200 cursor-pointer flex items-center justify-center shadow-sm"
              aria-label={`Toggle Navigation Menu (${shortcutLabel})`}
              title={`Toggle Navigation Menu (${shortcutLabel})`}
              data-cursor="pointer"
            >
              <HiMenuAlt3 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Slide-out Navigation Drawer Portal */}
      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                variants={backdropVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={toggleMenu}
                className="fixed inset-0 z-[99998] bg-slate-900/30 dark:bg-black/45 backdrop-blur-[3px] cursor-pointer h-screen w-screen"
              />

              <motion.div
                id="nav-drawer-content"
                data-lenis-prevent
                variants={drawerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed top-0 right-0 z-[99999] w-full max-w-sm sm:max-w-md h-screen max-h-screen bg-white/95 dark:bg-[#0b0f1e]/95 backdrop-blur-2xl border-l border-slate-200 dark:border-purple-400/20 shadow-2xl p-6 sm:p-8 flex flex-col justify-between overflow-y-auto box-border"
              >
                <div>
                  <div className="flex justify-between items-center pb-6 border-b border-slate-200 dark:border-purple-400/15">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 dark:bg-cyan-400 animate-ping" />
                      <span className="text-xs uppercase tracking-widest font-mono font-bold text-indigo-600 dark:text-cyan-400">
                        Navigation
                      </span>
                      <span className="inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-mono font-semibold text-indigo-700 dark:text-purple-200 bg-indigo-500/10 dark:bg-purple-500/15 border border-indigo-500/20 dark:border-purple-400/30 rounded-md">
                        {shortcutLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleTheme}
                        className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-purple-400/20 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-indigo-500/10 dark:hover:bg-purple-500/20 transition-all cursor-pointer"
                        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
                        data-cursor="pointer"
                      >
                        {isDark ? (
                          <Sun className="w-4 h-4 text-amber-400" />
                        ) : (
                          <Moon className="w-4 h-4 text-indigo-600" />
                        )}
                      </button>

                      <motion.button
                        type="button"
                        onClick={toggleMenu}
                        whileHover={{ scale: 1.08, rotate: 90 }}
                        whileTap={{ scale: 0.92 }}
                        className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-purple-400/20 flex items-center justify-center text-slate-800 dark:text-white hover:bg-indigo-500/10 dark:hover:bg-purple-500/20 transition-all cursor-pointer"
                        aria-label="Close Menu"
                        data-cursor="pointer"
                      >
                        <HiX className="text-xl" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Staggered Navigation Links */}
                  <div className="mt-8 flex flex-col gap-3">
                    {navLinks.map((nav, index) => (
                      <motion.a
                        key={nav.id}
                        variants={linkVariants}
                        href={`#${nav.id}`}
                        onClick={() => setIsOpen(false)}
                        className="group flex items-center justify-between p-3.5 rounded-xl hover:bg-indigo-500/8 dark:hover:bg-purple-500/12 border border-transparent hover:border-indigo-500/20 dark:hover:border-purple-400/25 transition-all duration-300"
                        data-cursor="pointer"
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-xs font-mono text-indigo-600/70 dark:text-cyan-400/70 group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors">
                            0{index + 1}
                          </span>
                          <span className="text-lg sm:text-xl font-display font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-white group-hover:translate-x-1 transition-all">
                            {nav.title}
                          </span>
                        </div>
                        <span className="text-indigo-600 dark:text-cyan-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                          →
                        </span>
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* Drawer Footer Socials */}
                <div className="pt-8 border-t border-slate-200 dark:border-purple-400/15 mt-8">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 font-mono font-semibold uppercase tracking-wider">
                    Connect & Reach Out
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://github.com/Ebikemeese"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-purple-400/20 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-indigo-500/10 dark:hover:bg-purple-500/20 transition-all"
                      aria-label="GitHub"
                      data-cursor="pointer"
                    >
                      <FaGithub className="text-lg" />
                    </a>

                    <a
                      href="mailto:ebikemeese@gmail.com"
                      className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-purple-400/20 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-indigo-500/10 dark:hover:bg-purple-500/20 transition-all"
                      aria-label="Email"
                      data-cursor="pointer"
                    >
                      <FaEnvelope className="text-lg" />
                    </a>

                    <a
                      href="#contact"
                      onClick={() => setIsOpen(false)}
                      className="ml-auto px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all"
                      data-cursor="pointer"
                    >
                      Get in Touch
                    </a>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default Navbar;
