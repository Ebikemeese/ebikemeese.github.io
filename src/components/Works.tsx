import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { styles } from "../styles";
import { projects } from "../constants";
import { IoIosSend } from "react-icons/io";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
} from "lucide-react";

interface Tag {
  name: string;
  color: string;
}

interface ProjectCardProps {
  index: number;
  name: string;
  description: string;
  image: string;
  source_code_link: string;
  tags: Tag[];
  catalog: string;
}

const AUTOPLAY_INTERVAL_MS = 5000;
const SWIPE_THRESHOLD = 45;

const getCardsPerView = (): number => {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  index,
  name,
  description,
  image,
  source_code_link,
  tags,
  catalog,
}) => {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="project-card glass-panel h-full p-5 rounded-3xl flex flex-col justify-between transition-all duration-300 hover:border-indigo-500/40 dark:hover:border-cyan-400/35 group"
    >
      <div>
        <div className="relative w-full h-[215px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#070b18] border border-slate-200/70 dark:border-white/10">
          <img
            src={image}
            alt={name}
            draggable={false}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          <div className="absolute top-3 right-3 flex items-center gap-2">
            <a
              href={source_code_link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${name}`}
              data-cursor="pointer"
              className="w-10 h-10 rounded-full bg-white/90 dark:bg-[#0b1022]/90 border border-slate-200 dark:border-purple-400/30 text-slate-900 dark:text-white flex justify-center items-center shadow-md hover:scale-110 hover:text-indigo-600 dark:hover:text-cyan-400 transition-all"
            >
              <IoIosSend className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-slate-900 dark:text-white font-bold text-xl sm:text-2xl">
              {name}
            </h3>
            <span className="font-mono text-[11px] text-indigo-600 dark:text-cyan-400 font-semibold">
              #{String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <p className="mt-2.5 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            {description}
          </p>

          <p className="mt-3 text-xs">
            <a
              href={catalog}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className="inline-flex items-center gap-1.5 font-medium text-indigo-600 dark:text-cyan-400 hover:underline"
            >
              Read more on my WhatsApp catalog
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>

        {["Greatkart", "Autospace"].includes(name) && (
          <p className="mt-2.5 pink-text-gradient text-xs font-medium">
            Note: Due to Render&apos;s free hosting plan, this website may take
            30 seconds or more to wake up.
          </p>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag.name}
            className={`text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-slate-100/80 dark:bg-white/5 ${tag.color}`}
          >
            #{tag.name}
          </span>
        ))}
      </div>
    </motion.article>
  );
};

const Works = () => {
  const prefersReducedMotion = useReducedMotion();
  const [cardsPerView, setCardsPerView] = useState<number>(getCardsPerView);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const maxIndex = Math.max(0, projects.length - cardsPerView);
  const effectiveIndex = Math.min(activeIndex, maxIndex);

  useEffect(() => {
    const handleResize = () => {
      const nextPerView = getCardsPerView();
      setCardsPerView(nextPerView);
      const nextMax = Math.max(0, projects.length - nextPerView);
      setActiveIndex((prev) => Math.min(prev, nextMax));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const paginate = useCallback(
    (step: number) => {
      setActiveIndex((prev) => {
        const clamped = Math.min(prev, maxIndex);
        if (maxIndex === 0) return 0;
        if (step > 0) {
          return clamped >= maxIndex ? 0 : clamped + 1;
        }
        return clamped <= 0 ? maxIndex : clamped - 1;
      });
    },
    [maxIndex]
  );

  useEffect(() => {
    if (prefersReducedMotion || isPaused || isHovered || maxIndex === 0) {
      return;
    }

    const timer = window.setInterval(() => {
      paginate(1);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, isHovered, maxIndex, paginate]);

  const handlePanEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -350) {
      paginate(1);
    } else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 350) {
      paginate(-1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      paginate(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      paginate(-1);
    }
  };

  const rangeStart = String(effectiveIndex + 1).padStart(2, "0");
  const rangeEnd = String(
    Math.min(effectiveIndex + cardsPerView, projects.length)
  ).padStart(2, "0");
  const totalCount = String(projects.length).padStart(2, "0");
  const slidePositions = maxIndex + 1;

  return (
    <section
      id="projects"
      className="relative px-4 sm:px-6 py-20 sm:py-24 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-200/70 dark:border-purple-400/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="text-center"
      >
        <p className={styles.sectionSubText}>Selected Engineering Work</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>Projects.</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
          Full-stack platforms, real-time systems, and interactive 3D web
          experiences built from first principles.
        </p>
      </motion.div>

      {/* Slider Region */}
      <div
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Engineering projects slider"
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="mt-12 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-cyan-400"
      >
        {/* Top Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl glass-panel">
            <span className="inline-block w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-700 dark:text-purple-300">
              {cardsPerView === 1
                ? `Project ${rangeStart} / ${totalCount}`
                : `Showing ${rangeStart}–${rangeEnd} of ${totalCount}`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              data-cursor="pointer"
              aria-label={isPaused ? "Play project slider" : "Pause project slider"}
              title={isPaused ? "Play project slider" : "Pause project slider"}
              className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-cyan-400 hover:border-indigo-500/40 dark:hover:border-cyan-400/40 transition-all cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-4 h-4" />
              ) : (
                <Pause className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => paginate(-1)}
              data-cursor="pointer"
              aria-label="Previous projects"
              className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-cyan-400 hover:border-indigo-500/40 dark:hover:border-cyan-400/40 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => paginate(1)}
              data-cursor="pointer"
              aria-label="Next projects"
              className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-cyan-400 hover:border-indigo-500/40 dark:hover:border-cyan-400/40 transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Track */}
        <div className="-mx-3.5 overflow-hidden py-2">
          <motion.div
            onPanEnd={handlePanEnd}
            animate={{
              x: `-${(effectiveIndex * 100) / cardsPerView}%`,
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0.15 }
                : { type: "spring", stiffness: 220, damping: 28, mass: 0.9 }
            }
            className="flex items-stretch touch-pan-y"
          >
            {projects.map((project, index) => (
              <div
                key={project.name}
                className="w-full md:w-1/2 lg:w-1/3 shrink-0 px-3.5"
              >
                <ProjectCard index={index} {...project} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Indicator Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-1">
          <div
            className="flex items-center gap-1.5 flex-wrap"
            role="tablist"
            aria-label="Project slide indicators"
          >
            {Array.from({ length: slidePositions }).map((_, idx) => {
              const isActive = effectiveIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide to project position ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="pointer"
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-8 bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 dark:from-purple-400 dark:to-cyan-400"
                      : "w-2.5 bg-slate-300 dark:bg-white/20 hover:bg-indigo-400/60"
                  }`}
                />
              );
            })}
          </div>

          <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
            Swipe or use arrow controls
          </span>
        </div>
      </div>
    </section>
  );
};

export default Works;
