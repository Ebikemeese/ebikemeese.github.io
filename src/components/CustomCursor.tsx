import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

type CursorVariant = "default" | "hover" | "text" | "click";

const CustomCursor: React.FC = () => {
  const { isDark } = useTheme();
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Motion values prevent React re-renders on every pointer move
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const dotX = useSpring(rawX, { stiffness: 900, damping: 38, mass: 0.2 });
  const dotY = useSpring(rawY, { stiffness: 900, damping: 38, mass: 0.2 });

  const ringX = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.45 });

  useEffect(() => {
    const checkMobile = () => {
      const coarse =
        window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.innerWidth < 768;
      setIsMobile(coarse);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    const onMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setIsVisible((prev) => (prev ? prev : true));
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);
    const onMouseDown = () => setCursorVariant("click");
    const onMouseUp = () => setCursorVariant("default");

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest(
        "a, button, [data-cursor='pointer'], .magneto, .service-card, .project-card, input, textarea"
      );
      const textEl = target.closest("p, h1, h2, h3, span");

      if (interactiveEl) {
        setCursorVariant("hover");
      } else if (textEl) {
        setCursorVariant("text");
      } else {
        setCursorVariant("default");
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.body.addEventListener("mouseleave", onMouseLeave);
    document.body.addEventListener("mouseenter", onMouseEnter);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", onMouseMove);
      document.body.removeEventListener("mouseleave", onMouseLeave);
      document.body.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [rawX, rawY]);

  if (isMobile || !isVisible) return null;

  const accentPrimary = isDark ? "#a78bfa" : "#4f46e5";
  const accentHover = isDark ? "#38bdf8" : "#0891b2";
  const accentText = isDark ? "#f472b6" : "#7c3aed";
  const accentClick = isDark ? "#60a5fa" : "#2563eb";

  const dotVariants = {
    default: { scale: 1, backgroundColor: accentPrimary },
    hover: { scale: 0.65, backgroundColor: accentHover },
    text: { scale: 0.85, backgroundColor: accentText },
    click: { scale: 1.5, backgroundColor: accentClick },
  };

  const ringVariants = {
    default: {
      scale: 1,
      rotate: 0,
      borderColor: isDark
        ? "rgba(167, 139, 250, 0.48)"
        : "rgba(79, 70, 229, 0.48)",
      backgroundColor: isDark
        ? "rgba(167, 139, 250, 0.05)"
        : "rgba(79, 70, 229, 0.04)",
    },
    hover: {
      scale: 1.65,
      rotate: 45,
      borderColor: isDark
        ? "rgba(56, 189, 248, 0.88)"
        : "rgba(8, 145, 178, 0.85)",
      backgroundColor: isDark
        ? "rgba(56, 189, 248, 0.12)"
        : "rgba(8, 145, 178, 0.1)",
    },
    text: {
      scale: 1.15,
      rotate: 0,
      borderColor: isDark
        ? "rgba(244, 114, 182, 0.58)"
        : "rgba(124, 58, 237, 0.58)",
      backgroundColor: isDark
        ? "rgba(244, 114, 182, 0.08)"
        : "rgba(124, 58, 237, 0.06)",
    },
    click: {
      scale: 0.82,
      rotate: 90,
      borderColor: isDark
        ? "rgba(96, 165, 250, 0.92)"
        : "rgba(37, 99, 235, 0.92)",
      backgroundColor: isDark
        ? "rgba(96, 165, 250, 0.18)"
        : "rgba(37, 99, 235, 0.14)",
    },
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer Precision Reticle Ring with Coordinate Ticks */}
      <motion.div
        className="fixed top-0 left-0 -ml-5 -mt-5 w-10 h-10 rounded-full border-[1.5px] flex items-center justify-center will-change-transform"
        style={{
          x: ringX,
          y: ringY,
          color: accentPrimary,
        }}
        variants={ringVariants}
        animate={cursorVariant}
        transition={{
          type: "spring",
          stiffness: 320,
          damping: 22,
        }}
      >
        <span className="absolute -top-1 w-[1.5px] h-1.5 bg-current opacity-65" />
        <span className="absolute -bottom-1 w-[1.5px] h-1.5 bg-current opacity-65" />
        <span className="absolute -left-1 h-[1.5px] w-1.5 bg-current opacity-65" />
        <span className="absolute -right-1 h-[1.5px] w-1.5 bg-current opacity-65" />
      </motion.div>

      {/* Center Precision Point */}
      <motion.div
        className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full will-change-transform"
        style={{
          x: dotX,
          y: dotY,
          boxShadow: isDark
            ? "0 0 12px rgba(167, 139, 250, 0.85)"
            : "0 0 10px rgba(79, 70, 229, 0.55)",
        }}
        variants={dotVariants}
        animate={cursorVariant}
        transition={{
          type: "spring",
          stiffness: 650,
          damping: 32,
        }}
      />
    </div>
  );
};

export default CustomCursor;
