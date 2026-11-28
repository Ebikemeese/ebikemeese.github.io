import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Calendar,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
  Music,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import { styles } from "../styles";
import {
  academicMilestones,
  educationInfo,
  researchHighlight,
} from "../constants";
import ImageLightbox, { type LightboxItem } from "./ui/ImageLightbox";

const EducationAndResearch = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = academicMilestones.map((item) => ({
    image: item.image,
    title: item.title,
    subtitle: item.caption,
  }));

  return (
    <section
      id="education"
      className="relative px-4 sm:px-6 py-20 sm:py-24 border-t border-slate-200/70 dark:border-purple-400/10"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className={styles.sectionSubText}>
              Academic Foundation &amp; Research
            </p>
            <h2 className={`${styles.sectionHeadText} mt-2`}>
              Education &amp; Research.
            </h2>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: B.Sc. Mathematics & Core Competencies */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Degree Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/12 dark:bg-purple-500/20 border border-indigo-500/25 dark:border-purple-400/30 flex items-center justify-center text-indigo-600 dark:text-cyan-400 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-indigo-600 dark:text-cyan-400 font-semibold">
                      {educationInfo.honours} · {educationInfo.eqfLevel}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                      {educationInfo.degree}
                    </h3>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-1">
                      {educationInfo.institution}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-600/10 to-cyan-500/10 dark:from-purple-500/20 dark:to-cyan-500/15 border border-indigo-500/25 dark:border-cyan-400/30 text-right">
                  <div className="font-mono text-lg sm:text-xl font-bold math-gradient-text">
                    {educationInfo.cgpa}
                  </div>
                  <div className="text-[11px] font-mono text-slate-600 dark:text-slate-300">
                    Cumulative GPA
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                  {educationInfo.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                  {educationInfo.location}
                </span>
              </div>

              {/* Historic First-Class Callout */}
              <div className="mt-5 p-4 rounded-2xl bg-indigo-500/8 dark:bg-purple-500/12 border border-indigo-500/20 dark:border-purple-400/25 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Historic Milestone:
                  </span>{" "}
                  {educationInfo.milestone}
                </p>
              </div>

              {/* 4 Competency Pillars */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {educationInfo.competencies.map((comp) => (
                  <div
                    key={comp.title}
                    className="p-4 rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10"
                  >
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {comp.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {comp.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Undergraduate Research Highlight */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-violet-500/10 dark:bg-purple-500/15 border border-violet-500/25 dark:border-purple-400/25 font-mono text-[11px] font-semibold text-violet-700 dark:text-purple-300">
                  <Music className="w-3.5 h-3.5" />
                  Undergraduate Research Thesis
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {researchHighlight.period}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                {researchHighlight.title}
              </h3>

              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {researchHighlight.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {researchHighlight.methods.map((method) => (
                  <li
                    key={method}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-cyan-400 shrink-0" />
                    <span>{method}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/10 flex items-center gap-2 text-xs font-medium text-indigo-700 dark:text-cyan-300">
                <Award className="w-4 h-4 shrink-0" />
                <span>{researchHighlight.recognition}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Convocation Milestones & Interests */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {academicMilestones.map((milestone, idx) => (
              <div
                key={milestone.id}
                className="glass-panel rounded-3xl p-4 sm:p-5 group"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative w-full h-[270px] sm:h-[300px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#070b18] border border-slate-200/80 dark:border-white/10 block cursor-pointer text-left"
                  aria-label={`Zoom ${milestone.title}`}
                  data-cursor="pointer"
                >
                  <img
                    src={milestone.image}
                    alt={milestone.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/75 border border-white/20 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300 font-semibold">
                      Convocation Milestone · Oct 2026
                    </span>
                    <h4 className="font-display text-white font-bold text-base mt-0.5">
                      {milestone.title}
                    </h4>
                  </div>
                </button>
                <p className="mt-3 px-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {milestone.caption}
                </p>
              </div>
            ))}

            <div className="glass-panel rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400 font-semibold">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Beyond Code &amp; Proofs</span>
              </div>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                Hobbies &amp; interests that keep creativity sharp:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {educationInfo.hobbies.map((hobby) => (
                  <span
                    key={hobby}
                    className="px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-slate-200"
                  >
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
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

export default EducationAndResearch;
