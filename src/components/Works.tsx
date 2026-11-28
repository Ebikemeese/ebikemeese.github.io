import { motion, AnimatePresence } from "framer-motion";
import { styles } from "../styles";
import { projects } from "../constants";
import { IoIosSend } from "react-icons/io";
import { useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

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

const cardVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      delay: i * 0.08,
      ease: [0.25, 1, 0.5, 1] as const,
    },
  }),
  exit: {
    opacity: 0,
    y: 20,
    scale: 0.96,
    transition: {
      duration: 0.25,
      ease: "easeIn" as const,
    },
  },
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
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      custom={index % 3}
      whileHover={{ y: -6 }}
      className="project-card glass-panel p-5 rounded-3xl flex flex-col justify-between transition-all duration-300 hover:border-indigo-500/40 dark:hover:border-cyan-400/35 group"
    >
      <div>
        <div className="relative w-full h-[215px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#070b18] border border-slate-200/70 dark:border-white/10">
          <img
            src={image}
            alt={name}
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
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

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

      {/* Animated Projects Grid */}
      <motion.div
        layout
        className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.name} index={index} {...project} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* View More / View Less button */}
      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          data-cursor="pointer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl glass-panel text-slate-800 dark:text-white font-semibold text-sm hover:border-indigo-500/45 dark:hover:border-cyan-400/45 hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          {showAll ? (
            <>
              Show Fewer Projects
              <ChevronUp className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
            </>
          ) : (
            <>
              View All Projects ({projects.length})
              <ChevronDown className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
            </>
          )}
        </button>
      </div>
    </section>
  );
};

export default Works;
