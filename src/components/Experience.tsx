import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, ChevronLeft, ChevronRight, MapPin, ZoomIn } from "lucide-react";
import { styles } from "../styles";
import { experiences, teachingGallery } from "../constants";
import type { Experience as ExperienceType } from "../constants/index.d";
import ImageLightbox, { type LightboxItem } from "./ui/ImageLightbox";

interface ExperienceCardProps {
  experience: ExperienceType;
  index: number;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 32 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex items-start gap-4 sm:gap-5 mb-10 last:mb-0"
    >
      {/* Timeline Node */}
      <div
        className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center z-10 border border-indigo-500/30 dark:border-purple-400/30 shadow-md"
        style={{ background: experience.iconBg }}
      >
        <img
          src={experience.icon}
          alt={experience.title}
          className="w-[75%] h-[75%] object-contain"
        />
      </div>

      {/* Card Content */}
      <div className="glass-panel p-5 sm:p-6 rounded-2xl w-full hover:border-indigo-500/35 dark:hover:border-cyan-400/35 transition-colors duration-300">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-slate-900 dark:text-white text-xl sm:text-2xl font-bold">
              {experience.title}
            </h3>
            {(experience.company || experience.location) && (
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-300">
                {experience.company && (
                  <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-cyan-400 font-semibold">
                    <Building2 className="w-3.5 h-3.5" />
                    {experience.company}
                  </span>
                )}
                {experience.location && (
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5" />
                    {experience.location}
                  </span>
                )}
              </div>
            )}
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 dark:bg-purple-500/15 border border-indigo-500/20 dark:border-purple-400/25 font-mono text-[11px] font-semibold text-indigo-700 dark:text-cyan-300">
            n = 0{index + 1} · {experience.date}
          </span>
        </div>

        <ul className="mt-4 space-y-2.5">
          {experience.points.map((point, idx) => (
            <li
              key={`experience-point-${idx}`}
              className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300 text-sm leading-relaxed"
            >
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-cyan-400 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentSlide = teachingGallery[activeSlide];
  const lightboxItems: LightboxItem[] = teachingGallery.map((item) => ({
    image: item.image,
    title: item.title,
    subtitle: item.caption,
  }));

  const handlePrev = () =>
    setActiveSlide(
      (prev) => (prev - 1 + teachingGallery.length) % teachingGallery.length
    );
  const handleNext = () =>
    setActiveSlide((prev) => (prev + 1) % teachingGallery.length);

  return (
    <section
      id="experience"
      className="relative px-4 sm:px-6 py-20 sm:py-24 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-200/70 dark:border-purple-400/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="text-center"
      >
        <p className={styles.sectionSubText}>
          Teaching · Engineering · Leadership
        </p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>Work Experience.</h2>
      </motion.div>

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Experience Cards */}
        <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col relative">
          {/* Timeline vertical axis */}
          <div className="absolute left-[21px] sm:left-[23px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-indigo-500/60 via-violet-500/40 to-cyan-500/20 dark:from-purple-400/60 dark:via-cyan-400/40 dark:to-transparent" />

          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`experience-${index}`}
              experience={experience}
              index={index}
            />
          ))}
        </div>

        {/* Interactive Teaching & Engineering Visual Showcase */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-28"
        >
          <div className="glass-panel rounded-3xl p-4 sm:p-5 overflow-hidden">
            <div className="relative rounded-2xl overflow-hidden bg-slate-100/80 dark:bg-[#070b18]/80 border border-slate-200/80 dark:border-white/10 group">
              <button
                type="button"
                onClick={() => setLightboxIndex(activeSlide)}
                className="w-full block cursor-pointer relative"
                aria-label={`Zoom ${currentSlide.title}`}
                data-cursor="pointer"
              >
                <img
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  className="w-full h-[380px] sm:h-[440px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/75 border border-white/20 text-white flex items-center justify-center">
                  <ZoomIn className="w-4 h-4" />
                </span>
                <div className="absolute bottom-3.5 left-4 right-4 text-left">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300 font-semibold">
                    {currentSlide.tag}
                  </span>
                  <h4 className="font-display text-white font-bold text-base sm:text-lg mt-0.5">
                    {currentSlide.title}
                  </h4>
                  <p className="text-xs text-slate-200/90 mt-1 line-clamp-2">
                    {currentSlide.caption}
                  </p>
                </div>
              </button>

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                data-cursor="pointer"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/70 hover:bg-indigo-600 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                data-cursor="pointer"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900/70 hover:bg-indigo-600 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-3 grid grid-cols-4 gap-2">
              {teachingGallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  data-cursor="pointer"
                  aria-label={`Show ${item.title}`}
                  className={`relative h-14 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                    activeSlide === idx
                      ? "border-indigo-500 dark:border-cyan-400 ring-2 ring-indigo-500/30 dark:ring-cyan-400/30"
                      : "border-slate-200/80 dark:border-white/10 opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>

            <div className="mt-3.5 flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400 px-1">
              <span>Schoolville Academy · Mentorship</span>
              <span className="text-indigo-600 dark:text-cyan-400 font-semibold">
                {activeSlide + 1} / {teachingGallery.length}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
};

export default Experience;
