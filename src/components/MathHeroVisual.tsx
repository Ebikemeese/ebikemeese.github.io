import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";

type CurveMode = "lissajous" | "rose" | "spiral";

const MODE_LABELS: Record<
  CurveMode,
  { title: string; equation: string; badge: string }
> = {
  lissajous: {
    title: "Harmonic Lissajous",
    equation: "x(t) = sin(a·t + δ),  y(t) = sin(b·t)",
    badge: "ℝ² Manifold",
  },
  rose: {
    title: "Maurer Rose",
    equation: "r(θ) = 0.28 + 0.72·cos(k·θ)",
    badge: "Polar Curve",
  },
  spiral: {
    title: "Fourier Epicycle",
    equation: "z(t) = ∑ cₙ · e^(i·nωt)",
    badge: "ℂ Plane",
  },
};

const MathHeroVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);
  const [mode, setMode] = useState<CurveMode>("lissajous");
  const modeRef = useRef<CurveMode>(mode);
  const [coords, setCoords] = useState({ nx: 0.5, ny: 0.5 });
  const hoverRef = useRef({ active: false, nx: 0.5, ny: 0.5 });
  const phaseRef = useRef(0);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) {
        if (!prefersReducedMotion) {
          animId = window.requestAnimationFrame(draw);
        }
        return;
      }

      if (!prefersReducedMotion) {
        phaseRef.current += 0.015;
      }
      const phase = phaseRef.current;
      ctx.clearRect(0, 0, w, h);

      const dark = isDarkRef.current;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.36;

      // Subtle polar & cartesian axes
      ctx.strokeStyle = dark
        ? "rgba(148, 163, 184, 0.14)"
        : "rgba(51, 65, 85, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(16, cy);
      ctx.lineTo(w - 16, cy);
      ctx.moveTo(cx, 16);
      ctx.lineTo(cx, h - 16);
      ctx.stroke();

      // Reference unit circles
      for (const scale of [0.48, 0.96]) {
        ctx.beginPath();
        ctx.arc(cx, cy, radius * scale, 0, Math.PI * 2);
        ctx.strokeStyle = dark
          ? "rgba(139, 92, 246, 0.14)"
          : "rgba(79, 70, 229, 0.12)";
        ctx.stroke();
      }

      const nx = hoverRef.current.active ? hoverRef.current.nx : 0.5;
      const ny = hoverRef.current.active ? hoverRef.current.ny : 0.5;

      const grad = ctx.createLinearGradient(0, 0, w, h);
      if (dark) {
        grad.addColorStop(0, "#a78bfa");
        grad.addColorStop(0.5, "#38bdf8");
        grad.addColorStop(1, "#f472b6");
      } else {
        grad.addColorStop(0, "#4f46e5");
        grad.addColorStop(0.5, "#0891b2");
        grad.addColorStop(1, "#7c3aed");
      }

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.beginPath();

      const currentMode = modeRef.current;
      const steps = 420;
      let tracerX = cx;
      let tracerY = cy;

      if (currentMode === "lissajous") {
        const a = 2 + Math.round(nx * 3);
        const b = 1 + Math.round(ny * 4);
        const delta = phase + nx * Math.PI;
        for (let i = 0; i <= steps; i++) {
          const t = (i / steps) * Math.PI * 2;
          const x = cx + Math.sin(a * t + delta) * radius;
          const y = cy + Math.sin(b * t) * radius * 0.88;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const tracerT = (phase * 1.4) % (Math.PI * 2);
        tracerX = cx + Math.sin(a * tracerT + delta) * radius;
        tracerY = cy + Math.sin(b * tracerT) * radius * 0.88;
      } else if (currentMode === "rose") {
        const k = 3 + Math.round(nx * 5);
        const mod = 0.25 + ny * 0.55;
        for (let i = 0; i <= steps; i++) {
          const theta = (i / steps) * Math.PI * 2;
          const r =
            radius *
            (0.28 + 0.72 * Math.cos(k * theta + phase * 0.8)) *
            (1 + mod * 0.2 * Math.sin(theta * 2 - phase));
          const x = cx + r * Math.cos(theta);
          const y = cy + r * Math.sin(theta);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const t = (phase * 1.1) % (Math.PI * 2);
        const rt =
          radius *
          (0.28 + 0.72 * Math.cos(k * t + phase * 0.8)) *
          (1 + mod * 0.2 * Math.sin(t * 2 - phase));
        tracerX = cx + rt * Math.cos(t);
        tracerY = cy + rt * Math.sin(t);
      } else {
        // Fourier Epicycle superposition
        const f1 = 1;
        const f2 = 3 + Math.round(nx * 3);
        const f3 = 5 + Math.round(ny * 4);
        for (let i = 0; i <= steps; i++) {
          const t = (i / steps) * Math.PI * 2;
          const x =
            cx +
            radius *
              (0.55 * Math.cos(f1 * t + phase * 0.5) +
                0.28 * Math.cos(f2 * t - phase) +
                0.17 * Math.sin(f3 * t + phase * 1.3));
          const y =
            cy +
            radius *
              (0.55 * Math.sin(f1 * t + phase * 0.5) +
                0.28 * Math.sin(f2 * t - phase) +
                0.17 * Math.cos(f3 * t + phase * 1.3));
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const t = (phase * 1.2) % (Math.PI * 2);
        tracerX =
          cx +
          radius *
            (0.55 * Math.cos(f1 * t + phase * 0.5) +
              0.28 * Math.cos(f2 * t - phase) +
              0.17 * Math.sin(f3 * t + phase * 1.3));
        tracerY =
          cy +
          radius *
            (0.55 * Math.sin(f1 * t + phase * 0.5) +
              0.28 * Math.sin(f2 * t - phase) +
              0.17 * Math.cos(f3 * t + phase * 1.3));
      }

      ctx.stroke();

      // Vector radius from origin to moving tracer point
      ctx.strokeStyle = dark
        ? "rgba(56, 189, 248, 0.4)"
        : "rgba(8, 145, 178, 0.4)";
      ctx.lineWidth = 1.1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(tracerX, tracerY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Tracer dot + halo
      ctx.fillStyle = dark
        ? "rgba(56, 189, 248, 0.25)"
        : "rgba(79, 70, 229, 0.2)";
      ctx.beginPath();
      ctx.arc(tracerX, tracerY, 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = dark ? "#38bdf8" : "#4f46e5";
      ctx.beginPath();
      ctx.arc(tracerX, tracerY, 4, 0, Math.PI * 2);
      ctx.fill();

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    hoverRef.current = { active: true, nx, ny };
    setCoords({ nx, ny });
  };

  const handlePointerLeave = () => {
    hoverRef.current.active = false;
  };

  const getParamLabel = () => {
    if (mode === "lissajous") {
      const a = 2 + Math.round(coords.nx * 3);
      const b = 1 + Math.round(coords.ny * 4);
      const delta = (coords.nx * Math.PI).toFixed(2);
      return `a=${a}, b=${b}, δ=${delta}`;
    }
    if (mode === "rose") {
      const k = 3 + Math.round(coords.nx * 5);
      const m = (0.25 + coords.ny * 0.55).toFixed(2);
      return `k=${k}, m=${m}`;
    }
    const f2 = 3 + Math.round(coords.nx * 3);
    const f3 = 5 + Math.round(coords.ny * 4);
    return `ω₁=1, ω₂=${f2}, ω₃=${f3}`;
  };

  const meta = MODE_LABELS[mode];

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative rounded-3xl border border-indigo-500/20 dark:border-purple-400/20 bg-white/75 dark:bg-[#0e1326]/75 backdrop-blur-xl shadow-2xl p-5 sm:p-6 overflow-hidden transition-colors duration-300"
      data-cursor="pointer"
    >
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-cyan-500 animate-pulse" />
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-700 dark:text-purple-300">
            Interactive Plot · {meta.badge}
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-200/70 dark:bg-white/5 p-1 rounded-xl border border-slate-300/60 dark:border-white/10">
          {(["lissajous", "rose", "spiral"] as CurveMode[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium capitalize transition-all cursor-pointer ${
                mode === item
                  ? "bg-indigo-600 dark:bg-purple-500 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Live Canvas */}
      <div className="relative w-full h-[250px] sm:h-[290px] rounded-2xl bg-slate-100/80 dark:bg-[#070b18]/80 border border-slate-200/80 dark:border-white/10 overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/85 dark:bg-[#0b1022]/85 border border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-700 dark:text-cyan-300 backdrop-blur-md">
          {meta.equation}
        </div>
        <div className="hidden sm:block absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/85 dark:bg-[#0b1022]/85 border border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-600 dark:text-slate-300 backdrop-blur-md">
          {getParamLabel()}
        </div>
      </div>

      {/* Bottom Caption */}
      <div className="mt-3 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
        <span className="font-medium text-slate-800 dark:text-slate-200">
          {meta.title}
        </span>
        <span className="font-mono text-[11px]">
          Move cursor inside to modulate parameters
        </span>
      </div>
    </div>
  );
};

export default MathHeroVisual;
