import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ShieldCheck,
  Trophy,
  ZoomIn,
} from "lucide-react";
import { styles } from "../styles";
import { awards } from "../constants";
import type { AwardCategory, AwardItem } from "../constants/index.d";
import ImageLightbox, { type LightboxItem } from "./ui/ImageLightbox";

type FilterOption = "All" | AwardCategory;

const CATEGORIES: FilterOption[] = [
  "All",
  "Academic Excellence",
  "Research & Innovation",
  "Leadership & Service",
  "Scholarships & Grants",
];

const AwardCard = ({
  award,
  index,
  onOpenLightbox,
}: {
  award: AwardItem;
  index: number;
  onOpenLightbox: (award: AwardItem, mediaIdx: number) => void;
}) => {
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const currentMedia = award.media[activeMediaIdx];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.97 }}
      transition={{
        duration: 0.4,
        delay: (index % 3) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5 }}
      className="glass-panel rounded-3xl p-5 flex flex-col justify-between hover:border-indigo-500/40 dark:hover:border-cyan-400/40 transition-all duration-300 group"
    >
      <div>
        {/* Media Stage or Credential Banner */}
        {award.media.length > 0 && currentMedia ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => onOpenLightbox(award, activeMediaIdx)}
              aria-label={`Inspect ${award.title} — ${currentMedia.label}`}
              data-cursor="pointer"
              className="relative w-full h-[225px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#070b18] border border-slate-200/80 dark:border-white/10 block cursor-pointer"
            >
              <img
                src={currentMedia.image}
                alt={currentMedia.alt}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
              <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/75 border border-white/20 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </span>
              {award.highlightBadge && (
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-md border border-white/15 font-mono text-[10px] font-semibold text-cyan-300">
                  {award.highlightBadge}
                </span>
              )}
            </button>

            {/* Media Toggle (Plaque vs Presentation Photo) */}
            {award.media.length > 1 && (
              <div className="mt-2.5 flex items-center gap-1.5">
                {award.media.map((mediaItem, idx) => (
                  <button
                    key={mediaItem.label}
                    type="button"
                    onClick={() => setActiveMediaIdx(idx)}
                    data-cursor="pointer"
                    className={`flex-1 py-1.5 px-2.5 rounded-xl text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                      activeMediaIdx === idx
                        ? "bg-indigo-600 dark:bg-purple-500 text-white shadow-sm"
                        : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-indigo-500/10"
                    }`}
                  >
                    {mediaItem.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="w-full h-[140px] rounded-2xl bg-gradient-to-br from-indigo-500/12 via-violet-500/10 to-cyan-500/12 dark:from-purple-500/18 dark:via-indigo-500/12 dark:to-cyan-500/15 border border-indigo-500/20 dark:border-purple-400/25 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/80 dark:bg-white/10 flex items-center justify-center text-indigo-600 dark:text-cyan-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              {award.highlightBadge && (
                <span className="px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-900/70 font-mono text-[10px] font-semibold text-indigo-700 dark:text-cyan-300">
                  {award.highlightBadge}
                </span>
              )}
            </div>
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              Verified State Bursary Credential
            </span>
          </div>
        )}

        {/* Metadata & Citation */}
        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span className="text-indigo-600 dark:text-cyan-400 font-semibold">
              {award.category}
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              {award.date}
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
            {award.title}
          </h3>

          <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            {award.issuer}
          </p>

          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {award.description}
          </p>
        </div>
      </div>

      {/* Verification / Document Links */}
      {award.links && award.links.length > 0 && (
        <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap gap-2">
          {award.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/10 dark:bg-purple-500/15 border border-indigo-500/20 dark:border-purple-400/25 text-indigo-700 dark:text-cyan-300 hover:bg-indigo-600 hover:text-white dark:hover:bg-purple-500 dark:hover:text-white text-xs font-mono font-semibold transition-all"
            >
              <Award className="w-3.5 h-3.5" />
              <span>{link.label}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      )}
    </motion.article>
  );
};

const Awards = () => {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");
  const [showAll, setShowAll] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[];
    index: number | null;
  }>({ items: [], index: null });

  const filteredAwards = useMemo(() => {
    if (activeCategory === "All") return awards;
    return awards.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  const visibleAwards =
    activeCategory === "All" && !showAll
      ? filteredAwards.slice(0, 6)
      : filteredAwards;

  const handleOpenLightbox = (award: AwardItem, mediaIdx: number) => {
    const items: LightboxItem[] = award.media.map((m) => ({
      image: m.image,
      title: `${award.title} — ${m.label}`,
      subtitle: `${award.issuer} · ${award.date}`,
      linkUrl: award.links?.[0]?.url,
      linkLabel: award.links?.[0]?.label,
    }));
    setLightboxState({ items, index: mediaIdx });
  };

  return (
    <section
      id="awards"
      className="relative px-4 sm:px-6 py-20 sm:py-24 border-t border-slate-200/70 dark:border-purple-400/10"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Header & Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <p className={styles.sectionSubText}>
              Merit · Research · Leadership
            </p>
            <h2 className={`${styles.sectionHeadText} mt-2`}>
              Honours, Awards &amp; Scholarships.
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl">
              Academic distinctions, research prizes, leadership awards, and
              competitive scholarships earned across undergraduate study and
              community service — switch between award plaques and ceremony
              photos or inspect official credentials.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl glass-panel self-start lg:self-auto">
            <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
            <div className="text-xs font-mono">
              <span className="font-bold text-slate-900 dark:text-white">
                {awards.length} Verified Honours
              </span>
              <span className="block text-slate-500 dark:text-slate-400">
                Faculty · Department · Library · State
              </span>
            </div>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? awards.length
                : awards.filter((a) => a.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                data-cursor="pointer"
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                  activeCategory === category
                    ? "bg-indigo-600 dark:bg-purple-500 text-white shadow-md shadow-indigo-500/20 dark:shadow-purple-500/25"
                    : "glass-panel text-slate-700 dark:text-slate-300 hover:border-indigo-500/40 dark:hover:border-cyan-400/40"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* Awards Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {visibleAwards.map((award, index) => (
              <AwardCard
                key={award.id}
                award={award}
                index={index}
                onOpenLightbox={handleOpenLightbox}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Expand / Collapse for All category */}
        {activeCategory === "All" && filteredAwards.length > 6 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              data-cursor="pointer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl glass-panel text-slate-800 dark:text-white font-semibold text-sm hover:border-indigo-500/45 dark:hover:border-cyan-400/45 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              {showAll ? (
                <>
                  Show Fewer Honours
                  <ChevronUp className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                </>
              ) : (
                <>
                  View All Honours &amp; Scholarships ({filteredAwards.length})
                  <ChevronDown className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <ImageLightbox
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChangeIndex={(idx) =>
          setLightboxState((prev) => ({ ...prev, index: idx }))
        }
      />
    </section>
  );
};

export default Awards;
