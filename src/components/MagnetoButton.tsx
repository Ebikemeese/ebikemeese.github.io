import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import "../assets/css/magneto.css";
import { useTheme } from "../context/ThemeContext";

type OtherTech = {
  name: string;
  icon: string;
  isInvert?: boolean;
};

interface MagnetoButtonProps {
  othertechs: OtherTech;
}

const MONOCHROME_ICON_NAMES = new Set([
  "three js",
  "three.js",
  "socket.io",
  "express js",
  "django rest framework",
  "shadcn/ui",
  "lenis",
  "fastify",
  "aceternity ui",
  "framer motion",
  "prisma",
  "expo",
  "better-auth",
  "coderabbit",
]);

const MagnetoButton: React.FC<MagnetoButtonProps> = ({ othertechs }) => {
  const magnetoRef = useRef<HTMLButtonElement>(null);
  const iconRef = useRef<HTMLImageElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { isDark } = useTheme();

  const isMonochrome =
    othertechs.isInvert ||
    MONOCHROME_ICON_NAMES.has(othertechs.name.toLowerCase());

  useEffect(() => {
    setImgError(false);
  }, [othertechs.icon]);

  useEffect(() => {
    const magneto = magnetoRef.current;
    const magnetoIcon = iconRef.current;

    if (!magneto || !magnetoIcon) return;

    const magnetoStrength = 30;
    const magnetoIconStrength = 52;

    const activateMagneto = (event: MouseEvent) => {
      const boundBox = magneto.getBoundingClientRect();
      const newX = (event.clientX - boundBox.left) / magneto.offsetWidth - 0.5;
      const newY = (event.clientY - boundBox.top) / magneto.offsetHeight - 0.5;

      gsap.to(magneto, {
        duration: 0.5,
        x: newX * magnetoStrength,
        y: newY * magnetoStrength,
        scale: 1.06,
        ease: "power3.out",
      });

      gsap.to(magnetoIcon, {
        duration: 0.5,
        x: newX * magnetoIconStrength,
        y: newY * magnetoIconStrength,
        rotation: newX * 14,
        ease: "power3.out",
      });
    };

    const resetMagneto = () => {
      gsap.to(magneto, {
        duration: 0.75,
        x: 0,
        y: 0,
        scale: 1,
        ease: "elastic.out(1, 0.4)",
      });
      gsap.to(magnetoIcon, {
        duration: 0.75,
        x: 0,
        y: 0,
        rotation: 0,
        ease: "elastic.out(1, 0.4)",
      });
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => {
      setIsHovered(false);
      resetMagneto();
    };

    magneto.addEventListener("mousemove", activateMagneto);
    magneto.addEventListener("mouseenter", handleMouseEnter);
    magneto.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      magneto.removeEventListener("mousemove", activateMagneto);
      magneto.removeEventListener("mouseenter", handleMouseEnter);
      magneto.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const iconFilterClass = isMonochrome
    ? isDark
      ? "brightness-0 invert"
      : "brightness-0 opacity-85"
    : "";

  const fallbackLabel = othertechs.name
    .split(/[\s/&()-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="relative flex flex-col items-center group">
      <button
        type="button"
        className="magneto relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/85 dark:bg-[#0f152c]/85 backdrop-blur-xl border border-slate-200/90 dark:border-purple-400/20 flex items-center justify-center shadow-md dark:shadow-[0_10px_28px_rgba(0,0,0,0.4)] hover:border-indigo-500/45 dark:hover:border-cyan-400/45 hover:shadow-[0_0_24px_rgba(79,70,229,0.22)] dark:hover:shadow-[0_0_26px_rgba(56,189,248,0.28)] transition-all duration-300"
        ref={magnetoRef}
        data-cursor="pointer"
        aria-label={othertechs.name}
      >
        {imgError ? (
          <span
            ref={iconRef as React.RefObject<HTMLSpanElement>}
            className="text-sm sm:text-base font-mono font-bold text-indigo-700 dark:text-cyan-300 pointer-events-none select-none"
          >
            {fallbackLabel}
          </span>
        ) : (
          <img
            ref={iconRef}
            src={othertechs.icon}
            alt={othertechs.name}
            className={`w-10 h-10 sm:w-12 sm:h-12 object-contain transition-transform pointer-events-none ${iconFilterClass}`}
            onError={() => setImgError(true)}
          />
        )}
      </button>

      {/* Tooltip on hover */}
      <span
        className={`absolute -bottom-8 px-2.5 py-1 bg-white/95 dark:bg-[#0e1326]/95 text-indigo-700 dark:text-cyan-300 text-[11px] font-mono font-semibold rounded-lg border border-slate-200 dark:border-purple-400/30 shadow-md whitespace-nowrap pointer-events-none transition-all duration-200 z-20 ${
          isHovered
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-1 scale-95"
        }`}
      >
        {othertechs.name}
      </span>
    </div>
  );
};

export default MagnetoButton;
