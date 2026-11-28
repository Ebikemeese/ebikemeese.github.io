import React, { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import myPic from "../assets/images/my-pic.png";
import graduationPic from "../assets/images/graduation.jpg";
import myPic2 from "../assets/images/my-pic-2.png";

interface HeroSlide {
  src: string;
  alt: string;
  label: string;
  caption: string;
  objectPosition: string;
}

const SLIDES: HeroSlide[] = [
  {
    src: myPic,
    alt: "Ebikeme Ese studio portrait",
    label: "Portrait",
    caption: "Ebikeme Ese — Mathematician & Full-Stack Developer",
    objectPosition: "object-top",
  },
  {
    src: graduationPic,
    alt: "Ebikeme Ese in Clifford University graduation gown",
    label: "Graduation",
    caption: "First-Class B.Sc. Mathematics · Clifford University",
    objectPosition: "object-[50%_40%]",
  },
  {
    src: myPic2,
    alt: "Ebikeme Ese outdoors on campus",
    label: "Campus",
    caption: "Beyond the Terminal · Clifford University Grounds",
    objectPosition: "object-[50%_75%]",
  },
];

const AUTOPLAY_INTERVAL_MS = 4500;
const SWIPE_CONFIDENCE_THRESHOLD = 45;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
    scale: 1.02,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
    scale: 0.98,
  }),
};

const MathHeroVisual: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const paginate = useCallback((step: number) => {
    setSlide(([prevIndex]) => {
      const nextIndex = (prevIndex + step + SLIDES.length) % SLIDES.length;
      return [nextIndex, step >= 0 ? 1 : -1];
    });
  }, []);

  const goToSlide = useCallback((targetIndex: number) => {
    setSlide(([prevIndex]) => {
      if (prevIndex === targetIndex) return [prevIndex, 1];
      return [targetIndex, targetIndex > prevIndex ? 1 : -1];
    });
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || isHovered) return;

    const timer = window.setInterval(() => {
      paginate(1);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, isHovered, paginate]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -SWIPE_CONFIDENCE_THRESHOLD || info.velocity.x < -300) {
      paginate(1);
    } else if (
      info.offset.x > SWIPE_CONFIDENCE_THRESHOLD ||
      info.velocity.x > 300
    ) {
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

  const currentSlide = SLIDES[index];
  const slideNumber = String(index + 1).padStart(2, "0");
  const totalSlides = String(SLIDES.length).padStart(2, "0");

  return (
    <div
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Ebikeme Ese photo slider"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative rounded-3xl border border-indigo-500/20 dark:border-purple-400/20 bg-white/75 dark:bg-[#0e1326]/75 backdrop-blur-xl shadow-2xl p-4 sm:p-5 overflow-hidden transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-cyan-400"
    >
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-cyan-500 animate-pulse" />
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-700 dark:text-purple-300">
            {slideNumber} / {totalSlides} · {currentSlide.label}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 bg-slate-200/70 dark:bg-white/5 p-1 rounded-xl border border-slate-300/60 dark:border-white/10">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.label}
                type="button"
                onClick={() => goToSlide(idx)}
                data-cursor="pointer"
                aria-label={`Show ${slide.label} photo`}
                aria-current={index === idx ? "true" : undefined}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium transition-all cursor-pointer ${
                  index === idx
                    ? "bg-indigo-600 dark:bg-purple-500 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {slide.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            data-cursor="pointer"
            aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
            title={isPaused ? "Play slideshow" : "Pause slideshow"}
            className="w-8 h-8 rounded-xl bg-slate-200/70 dark:bg-white/5 border border-slate-300/60 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors cursor-pointer"
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5" />
            ) : (
              <Pause className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Image Slider Viewport */}
      <div className="group relative w-full h-[360px] sm:h-[420px] lg:h-[440px] rounded-2xl bg-slate-100/80 dark:bg-[#070b18]/80 border border-slate-200/80 dark:border-white/10 overflow-hidden select-none">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlide.src}
            custom={direction}
            variants={prefersReducedMotion ? undefined : slideVariants}
            initial={prefersReducedMotion ? { opacity: 0 } : "enter"}
            animate={prefersReducedMotion ? { opacity: 1 } : "center"}
            exit={prefersReducedMotion ? { opacity: 0 } : "exit"}
            transition={{
              x: { type: "spring", stiffness: 260, damping: 28 },
              opacity: { duration: 0.3 },
              scale: { duration: 0.35 },
            }}
            drag={prefersReducedMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
          >
            <img
              src={currentSlide.src}
              alt={currentSlide.alt}
              draggable={false}
              className={`w-full h-full object-cover ${currentSlide.objectPosition}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom Scrim & Caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
        <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-slate-950/60 border border-white/15 backdrop-blur-md">
            <p className="text-xs sm:text-sm font-medium text-white">
              {currentSlide.caption}
            </p>
          </div>
        </div>

        {/* Previous / Next Controls */}
        <button
          type="button"
          onClick={() => paginate(-1)}
          data-cursor="pointer"
          aria-label="Previous image"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/55 hover:bg-indigo-600 text-white border border-white/15 backdrop-blur-md flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-200 cursor-pointer shadow-lg"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => paginate(1)}
          data-cursor="pointer"
          aria-label="Next image"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950/55 hover:bg-indigo-600 text-white border border-white/15 backdrop-blur-md flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-200 cursor-pointer shadow-lg"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Indicator Dots & Hint */}
      <div className="mt-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide indicators">
          {SLIDES.map((slide, idx) => {
            const isActive = index === idx;
            return (
              <button
                key={slide.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1}: ${slide.label}`}
                onClick={() => goToSlide(idx)}
                data-cursor="pointer"
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-7 bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 dark:from-purple-400 dark:to-cyan-400"
                    : "w-2 bg-slate-300 dark:bg-white/20 hover:bg-indigo-400/60"
                }`}
              />
            );
          })}
        </div>

        <span className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
          Swipe or use arrows
        </span>
      </div>
    </div>
  );
};

export default MathHeroVisual;
