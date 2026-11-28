import { useState } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { services } from "../constants/index";
import { esePortrait, eseGraduation } from "../assets/portfolioMedia";
import { Sigma, Code2, Layers, Cpu, MapPin, Award } from "lucide-react";

const MATH_PILLARS = [
  {
    icon: Sigma,
    label: "Applied Mathematics",
    detail:
      "First-Class B.Sc. Mathematics (4.68 CGPA) — calculus, linear algebra, group theory, probability & formal proofs.",
  },
  {
    icon: Code2,
    label: "Full-Stack Architecture",
    detail:
      "End-to-end engineering with Python, Django, DRF, Node.js, Express, Java, PHP, TypeScript, React & PostgreSQL/MySQL.",
  },
  {
    icon: Layers,
    label: "Interactive Systems & 3D",
    detail:
      "Fluid interfaces crafted with Three.js, WebGL, GSAP, Framer Motion, and Tailwind CSS with responsive design across devices.",
  },
  {
    icon: Cpu,
    label: "Mentorship & Delivery",
    detail:
      "Software Development Instructor at Schoolville Tech Academy; auth, payments, Sentry telemetry & clean modular design.",
  },
];

const PORTRAITS = [
  {
    src: esePortrait,
    label: "Portrait",
    caption: "Ebikeme Ese — Mathematician & Full-Stack Developer",
  },
  {
    src: eseGraduation,
    label: "B.Sc. Sash",
    caption: "First-Class B.Sc. Mathematics Graduate · Clifford University",
  },
];

const ServiceCard = ({
  title,
  icon,
  index,
}: {
  title: string;
  icon: string;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="service-card group relative rounded-3xl p-[1px] green-pink-gradient shadow-lg dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
      data-cursor="pointer"
    >
      <div className="h-full rounded-[23px] bg-white/90 dark:bg-[#0c1124]/92 backdrop-blur-xl p-7 flex flex-col items-center justify-center text-center gap-5 transition-colors duration-300">
        <div className="relative w-16 h-16 rounded-2xl bg-indigo-500/10 dark:bg-purple-500/15 border border-indigo-500/20 dark:border-purple-400/25 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <img
            src={icon}
            alt={title}
            className="w-10 h-10 object-contain"
          />
        </div>
        <div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            0{index + 1} · Core Discipline
          </span>
          <h3 className="mt-1 font-display text-slate-900 dark:text-white text-xl font-bold">
            {title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
};

const About = () => {
  const [portraitIdx, setPortraitIdx] = useState(0);
  const currentPortrait = PORTRAITS[portraitIdx];

  return (
    <section
      id="about"
      className="relative px-4 sm:px-6 py-20 sm:py-24 border-t border-slate-200/70 dark:border-purple-400/10"
    >
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-7">
            <p className={styles.sectionSubText}>About · Mathematical Foundations</p>
            <h2 className={`${styles.sectionHeadText} mt-2`}>
              Where Proof Meets Production.
            </h2>

            <p className="mt-5 text-slate-600 dark:text-slate-300 text-base sm:text-[17px] leading-relaxed">
              I&apos;m a{" "}
              <span className="text-slate-900 dark:text-white font-semibold">
                First-Class Mathematics graduate (4.68 CGPA)
              </span>{" "}
              from Clifford University — the first student in the department&apos;s
              Mathematics program to graduate with First-Class Honours — and a{" "}
              <span className="text-slate-900 dark:text-white font-semibold">
                Full-Stack Software Developer
              </span>{" "}
              proficient in JavaScript, TypeScript, Python, Java, and PHP.
            </p>

            <p className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-[17px] leading-relaxed">
              Currently serving as a{" "}
              <span className="text-slate-900 dark:text-white font-semibold">
                Software Development Instructor at Schoolville Tech Academy
              </span>{" "}
              in Ughelli, Nigeria, I mentor aspiring developers while building
              production applications with React, Django, Django REST Framework,
              Node.js, Express.js, Three.js, MongoDB, PostgreSQL, and MySQL.
            </p>

            {/* Mathematical & Engineering Pillars Bento */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {MATH_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="glass-panel rounded-2xl p-4 flex items-start gap-3.5 hover:border-indigo-500/35 dark:hover:border-cyan-400/35 transition-colors"
                  >
                    <div className="w-9 h-9 shrink-0 rounded-xl bg-indigo-500/10 dark:bg-purple-500/15 border border-indigo-500/20 dark:border-purple-400/25 flex items-center justify-center text-indigo-600 dark:text-cyan-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                        {pillar.label}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Personal Portrait Showcase */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-4 sm:p-5">
              <div className="relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#070b18] border border-slate-200/80 dark:border-white/10 h-[380px] sm:h-[430px]">
                <img
                  src={currentPortrait.src}
                  alt={currentPortrait.caption}
                  className="w-full h-full object-cover object-top transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 font-semibold">
                      <Award className="w-3.5 h-3.5" />
                      <span>First-Class Honours · 4.68 CGPA</span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-white mt-0.5">
                      {currentPortrait.caption}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                  Ughelli, Delta State, Nigeria
                </span>

                <div className="flex items-center gap-1.5">
                  {PORTRAITS.map((p, idx) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setPortraitIdx(idx)}
                      data-cursor="pointer"
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                        portraitIdx === idx
                          ? "bg-indigo-600 dark:bg-purple-500 text-white"
                          : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-indigo-500/10"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Service Disciplines */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} index={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
