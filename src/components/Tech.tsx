import { useState } from "react";
import { motion } from "framer-motion";
import { technologies, othertechs } from "../constants";
import { styles } from "@/styles";
import MagnetoButton from "./MagnetoButton";

type TechCategory = "All" | "Frontend & 3D" | "Backend & Real-Time" | "Data, Auth & DevOps";

const FRONTEND_SET = new Set([
  "html 5",
  "css 3",
  "javascript",
  "typescript",
  "react js",
  "tailwind css",
  "three js",
  "vite",
  "bootstrap",
  "gsap",
  "jquery",
  "react native",
  "expo",
  "shadcn/ui",
  "refine",
  "daisyui",
  "aceternity ui",
  "lenis",
  "framer motion",
  "nativewind",
]);

const BACKEND_SET = new Set([
  "django",
  "socket.io",
  "node js",
  "express js",
  "django rest framework",
  "python",
  "java",
  "php",
  "fastify",
  "webrtc",
  "websockets (daphne)",
  "vapi ai",
  "celery",
]);

const CATEGORIES: TechCategory[] = [
  "All",
  "Frontend & 3D",
  "Backend & Real-Time",
  "Data, Auth & DevOps",
];

const Tech = () => {
  const [activeCategory, setActiveCategory] = useState<TechCategory>("All");
  const allTechSkills = [...technologies, ...othertechs];

  const filteredTechs = allTechSkills.filter((tech) => {
    if (activeCategory === "All") return true;
    const key = tech.name.toLowerCase();
    if (activeCategory === "Frontend & 3D") return FRONTEND_SET.has(key);
    if (activeCategory === "Backend & Real-Time") return BACKEND_SET.has(key);
    return !FRONTEND_SET.has(key) && !BACKEND_SET.has(key);
  });

  return (
    <section
      id="tech"
      className="relative px-4 sm:px-6 py-20 sm:py-24 border-t border-slate-200/70 dark:border-purple-400/10"
    >
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="text-center md:text-left">
            <p className={styles.sectionSubText}>Tools &amp; Frameworks</p>
            <h2 className={`${styles.sectionHeadText} mt-2`}>
              Tech Stack &amp; Skills.
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl">
              Interactive magnetic skill nodes — hover any node to feel the
              vector-field pull, or filter by engineering layer.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center md:justify-end gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                data-cursor="pointer"
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                  activeCategory === category
                    ? "bg-indigo-600 dark:bg-purple-500 text-white shadow-md shadow-indigo-500/20 dark:shadow-purple-500/25"
                    : "glass-panel text-slate-700 dark:text-slate-300 hover:border-indigo-500/40 dark:hover:border-cyan-400/40"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Magneto Balls Tech Grid */}
        <motion.div
          layout
          className="flex flex-row flex-wrap justify-center items-center gap-6 sm:gap-8 md:gap-9 mt-14"
        >
          {filteredTechs.map((tech, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: (idx % 10) * 0.03 }}
              className="magneto-item cursor-pointer mb-2"
              key={tech.name}
              title={tech.name}
            >
              <MagnetoButton othertechs={tech} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Tech;
