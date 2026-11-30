import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "../assets/css/loader.css";
import { useTheme } from "../context/ThemeContext";

const Loader = () => {
  const loaderRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!loaderRef.current) {
        setHidden(true);
        return;
      }
      gsap.to(loaderRef.current, {
        y: "-100%",
        opacity: 0,
        duration: 0.65,
        ease: "power3.inOut",
        onComplete: () => {
          setHidden(true);
        },
      });
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={loaderRef}
      className={`loader-container ${isDark ? "dark-loader" : "light-loader"}`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className="loader-ring absolute inset-0 rounded-full border-2 border-indigo-500/25 dark:border-purple-400/25 border-t-indigo-600 dark:border-t-cyan-400" />
          <span className="font-mono text-2xl font-bold text-indigo-600 dark:text-cyan-400">
            ∑
          </span>
        </div>
        <div className="text-center">
          <p className="font-display text-lg font-bold tracking-tight">
            Ebikeme Ese
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400 mt-0.5">
            f(math) → code
          </p>
        </div>
      </div>
    </div>
  );
};

export default Loader;
