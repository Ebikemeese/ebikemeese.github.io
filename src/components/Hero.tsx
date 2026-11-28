import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Github, Sparkles } from "lucide-react";
import { styles } from "../styles";
import MathHeroVisual from "./MathHeroVisual";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[calc(100vh-76px)] flex items-center py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Identity & Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Role Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 dark:bg-purple-500/15 border border-indigo-500/25 dark:border-purple-400/25 text-indigo-700 dark:text-cyan-300 text-xs font-mono font-semibold tracking-wide mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>∑ Mathematician · Full-Stack Developer &amp; Instructor</span>
          </div>

          {/* Main Display Title */}
          <h1 className={styles.heroHeadText}>
            Hi, I&apos;m <span className="math-gradient-text">Ebikeme Ese</span>
            <span className="block text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-700 dark:text-slate-200 mt-3 tracking-normal">
              Turning Mathematical Rigor into Scalable Software.
            </span>
          </h1>

          {/* Description */}
          <p className={`${styles.heroSubText} mt-6 max-w-2xl`}>
            Based in Nigeria, I&apos;m a{" "}
            <span className="text-slate-900 dark:text-white font-semibold">
              Mathematician
            </span>{" "}
            and a{" "}
            <span className="text-slate-900 dark:text-white font-semibold">
              Full-Stack Software Developer &amp; Instructor
            </span>{" "}
            — architecting resilient Python/Django, Node.js, Java &amp; PHP
            backends, type-safe React interfaces, real-time systems, and
            mentoring aspiring engineers.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:via-violet-500 hover:to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 dark:shadow-purple-500/25 transition-all duration-300 hover:-translate-y-0.5"
              data-cursor="pointer"
            >
              Explore Projects
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href="#awards"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl glass-panel text-slate-800 dark:text-slate-100 font-semibold text-sm hover:border-indigo-500/40 dark:hover:border-cyan-400/40 transition-all duration-300 hover:-translate-y-0.5"
              data-cursor="pointer"
            >
              Honours &amp; Awards
            </a>

            <a
              href="https://github.com/Ebikemeese"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl border border-slate-300/80 dark:border-white/15 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 hover:border-indigo-500/40 dark:hover:border-cyan-400/40 font-mono text-xs font-semibold transition-all duration-300"
              data-cursor="pointer"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>

          {/* Mathematical × Engineering Proof Strip */}
          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-5 w-full max-w-xl">
            <div className="glass-panel rounded-2xl p-3.5 sm:p-4">
              <div className="font-mono text-lg sm:text-xl font-bold text-indigo-600 dark:text-cyan-400">
                3+
              </div>
              <div className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-medium">
                Years Experience
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-3.5 sm:p-4">
              <div className="font-mono text-lg sm:text-xl font-bold text-violet-600 dark:text-purple-400">
                12+
              </div>
              <div className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-medium">
                Production Systems
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-3.5 sm:p-4">
              <div className="font-mono text-lg sm:text-xl font-bold text-cyan-600 dark:text-pink-400">
                11+
              </div>
              <div className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-medium">
                Awards &amp; Scholarships
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Interactive Mathematical Curve Plotter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 w-full"
        >
          <MathHeroVisual />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
