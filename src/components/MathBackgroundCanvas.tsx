import React, { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  phase: number;
  hueType: 0 | 1 | 2;
}

interface MathGlyph {
  x: number;
  y: number;
  vx: number;
  vy: number;
  symbol: string;
  size: number;
  alpha: number;
  rotation: number;
  vRot: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

const MATH_SYMBOLS = [
  "∑",
  "∫",
  "∂",
  "∇",
  "λ",
  "π",
  "∞",
  "∀",
  "∃",
  "∈",
  "ℝⁿ",
  "φ",
  "Δ",
  "⊕",
  "≡",
  "θ",
  "eⁱπ + 1 = 0",
  "O(log n)",
  "det(A)",
  "∇×F",
];

const MathBackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId = 0;

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const particles: Particle[] = [];
    const glyphs: MathGlyph[] = [];
    const ripples: Ripple[] = [];
    const trail: TrailPoint[] = [];

    const initScene = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = width * height;
      const particleCount = Math.max(
        34,
        Math.min(92, Math.floor(area / 17000))
      );
      const glyphCount = Math.max(12, Math.min(26, Math.floor(area / 58000)));

      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          baseRadius: 1.5 + Math.random() * 1.8,
          phase: Math.random() * Math.PI * 2,
          hueType: (i % 3) as 0 | 1 | 2,
        });
      }

      glyphs.length = 0;
      for (let i = 0; i < glyphCount; i++) {
        glyphs.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -0.08 - Math.random() * 0.18,
          symbol: MATH_SYMBOLS[i % MATH_SYMBOLS.length],
          size: 13 + Math.random() * 9,
          alpha: 0.08 + Math.random() * 0.1,
          rotation: (Math.random() - 0.5) * 0.4,
          vRot: (Math.random() - 0.5) * 0.002,
        });
      }
    };

    const handleResize = () => {
      initScene();
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.prevX = e.clientX;
        pointer.prevY = e.clientY;
        pointer.active = true;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 240,
        alpha: 0.55,
      });

      // Harmonic radial impulse on nearby particles
      for (const p of particles) {
        const dx = p.x - e.clientX;
        const dy = p.y - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 210) {
          const force = ((210 - dist) / 210) * 2.2;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }
    };

    initScene();
    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("pointercancel", handlePointerLeave);
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    let time = 0;

    const getPalette = () => {
      if (isDarkRef.current) {
        return {
          bgBase: "#070913",
          gridLine: "rgba(139, 92, 246, 0.055)",
          gridHighlight: "rgba(56, 189, 248, 0.22)",
          cursorGlowInner: "rgba(139, 92, 246, 0.16)",
          cursorGlowMid: "rgba(6, 182, 212, 0.07)",
          trailColor: "56, 189, 248",
          nodeColors: ["167, 139, 250", "56, 189, 248", "244, 114, 182"],
          edgeColor: "139, 92, 246",
          cursorEdgeColor: "34, 211, 238",
          glyphBase: "196, 181, 253",
          glyphActive: "103, 232, 249",
          rippleColor: "167, 139, 250",
        };
      }
      return {
        bgBase: "#f5f7fc",
        gridLine: "rgba(79, 70, 229, 0.065)",
        gridHighlight: "rgba(14, 116, 144, 0.22)",
        cursorGlowInner: "rgba(79, 70, 229, 0.11)",
        cursorGlowMid: "rgba(14, 116, 144, 0.05)",
        trailColor: "79, 70, 229",
        nodeColors: ["79, 70, 229", "8, 145, 178", "124, 58, 237"],
        edgeColor: "79, 70, 229",
        cursorEdgeColor: "8, 145, 178",
        glyphBase: "71, 85, 105",
        glyphActive: "79, 70, 229",
        rippleColor: "79, 70, 229",
      };
    };

    const drawGrid = (palette: ReturnType<typeof getPalette>) => {
      const spacing = 72;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const warpRadius = 220;

      const getWarpedPoint = (gx: number, gy: number) => {
        if (!pointer.active || prefersReducedMotion) {
          return { x: gx, y: gy, intensity: 0 };
        }
        const dx = gx - pointer.x;
        const dy = gy - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist >= warpRadius || dist === 0) {
          return { x: gx, y: gy, intensity: 0 };
        }
        const factor = 1 - dist / warpRadius;
        const smooth = factor * factor;
        const push = smooth * 14;
        return {
          x: gx + (dx / dist) * push,
          y: gy + (dy / dist) * push,
          intensity: smooth,
        };
      };

      ctx.lineWidth = 1;
      ctx.strokeStyle = palette.gridLine;

      // Vertical warped grid curves
      for (let c = 0; c <= cols; c++) {
        const baseX = c * spacing;
        ctx.beginPath();
        for (let r = 0; r <= rows; r++) {
          const baseY = r * spacing;
          const pt = getWarpedPoint(baseX, baseY);
          if (r === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // Horizontal warped grid curves
      for (let r = 0; r <= rows; r++) {
        const baseY = r * spacing;
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const baseX = c * spacing;
          const pt = getWarpedPoint(baseX, baseY);
          if (c === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // Highlight lattice points near cursor
      if (pointer.active && !prefersReducedMotion) {
        const startC = Math.max(0, Math.floor((pointer.x - warpRadius) / spacing));
        const endC = Math.min(cols, Math.ceil((pointer.x + warpRadius) / spacing));
        const startR = Math.max(0, Math.floor((pointer.y - warpRadius) / spacing));
        const endR = Math.min(rows, Math.ceil((pointer.y + warpRadius) / spacing));

        for (let c = startC; c <= endC; c++) {
          for (let r = startR; r <= endR; r++) {
            const pt = getWarpedPoint(c * spacing, r * spacing);
            if (pt.intensity > 0.04) {
              ctx.fillStyle = palette.gridHighlight;
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, 1.2 + pt.intensity * 1.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
    };

    const renderFrame = () => {
      time += 0.012;
      const palette = getPalette();

      // Smooth cursor interpolation
      if (pointer.active) {
        pointer.prevX = pointer.x;
        pointer.prevY = pointer.y;
        pointer.x += (pointer.targetX - pointer.x) * 0.18;
        pointer.y += (pointer.targetY - pointer.y) * 0.18;
        pointer.vx = pointer.x - pointer.prevX;
        pointer.vy = pointer.y - pointer.prevY;

        if (!prefersReducedMotion && Math.hypot(pointer.vx, pointer.vy) > 0.6) {
          trail.push({ x: pointer.x, y: pointer.y, life: 1 });
          if (trail.length > 20) trail.shift();
        }
      }

      // Clear & paint subtle theme background
      ctx.clearRect(0, 0, width, height);

      // Ambient corner glows
      const topGlow = ctx.createRadialGradient(
        width * 0.18,
        height * 0.15,
        0,
        width * 0.18,
        height * 0.15,
        Math.max(width, height) * 0.55
      );
      topGlow.addColorStop(
        0,
        isDarkRef.current
          ? "rgba(109, 40, 217, 0.12)"
          : "rgba(99, 102, 241, 0.08)"
      );
      topGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, width, height);

      const bottomGlow = ctx.createRadialGradient(
        width * 0.84,
        height * 0.8,
        0,
        width * 0.84,
        height * 0.8,
        Math.max(width, height) * 0.5
      );
      bottomGlow.addColorStop(
        0,
        isDarkRef.current
          ? "rgba(6, 182, 212, 0.09)"
          : "rgba(14, 165, 233, 0.08)"
      );
      bottomGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bottomGlow;
      ctx.fillRect(0, 0, width, height);

      // 1. Warped mathematical coordinate grid
      drawGrid(palette);

      // 2. Cursor spotlight aura & decaying trajectory curve
      if (pointer.active && !prefersReducedMotion) {
        const spot = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          260
        );
        spot.addColorStop(0, palette.cursorGlowInner);
        spot.addColorStop(0.45, palette.cursorGlowMid);
        spot.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = spot;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 260, 0, Math.PI * 2);
        ctx.fill();

        if (trail.length > 2) {
          for (let i = 1; i < trail.length; i++) {
            const p0 = trail[i - 1];
            const p1 = trail[i];
            ctx.strokeStyle = `rgba(${palette.trailColor}, ${p1.life * 0.35})`;
            ctx.lineWidth = Math.max(0.5, p1.life * 2.2);
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
        }
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.045;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      // 3. Floating mathematical glyphs with cursor deflection
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const g of glyphs) {
        if (!prefersReducedMotion) {
          g.x += g.vx;
          g.y += g.vy;
          g.rotation += g.vRot;

          if (g.y < -30) {
            g.y = height + 30;
            g.x = Math.random() * width;
          }
          if (g.x < -30) g.x = width + 30;
          if (g.x > width + 30) g.x = -30;
        }

        let proximity = 0;
        let offsetX = 0;
        let offsetY = 0;
        if (pointer.active && !prefersReducedMotion) {
          const dx = g.x - pointer.x;
          const dy = g.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180 && dist > 0) {
            proximity = 1 - dist / 180;
            offsetX = (dx / dist) * proximity * 18;
            offsetY = (dy / dist) * proximity * 18;
          }
        }

        ctx.save();
        ctx.translate(g.x + offsetX, g.y + offsetY);
        ctx.rotate(g.rotation);
        const scale = 1 + proximity * 0.25;
        ctx.scale(scale, scale);
        ctx.font = `500 ${Math.round(g.size)}px "JetBrains Mono", "Fira Code", monospace`;
        const rgb = proximity > 0.2 ? palette.glyphActive : palette.glyphBase;
        const alpha = Math.min(0.75, g.alpha + proximity * 0.45);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fillText(g.symbol, 0, 0);
        ctx.restore();
      }

      // 4. Vector field particles & graph-theoretic edges
      const maxEdgeDist = 128;
      const cursorConnectDist = 185;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          // Curl-like harmonic vector field drift
          const fieldX = Math.cos(p.y * 0.0045 + time * 0.45) * 0.016;
          const fieldY = Math.sin(p.x * 0.0045 + time * 0.4) * 0.016;
          p.vx += fieldX;
          p.vy += fieldY;

          // Cursor orbital / repulsion interaction
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);

            if (dist < 210 && dist > 1) {
              const normX = dx / dist;
              const normY = dy / dist;
              const strength = (210 - dist) / 210;

              if (dist < 68) {
                // Soft inner repulsion so particles dance around the cursor
                p.vx -= normX * strength * 0.32;
                p.vy -= normY * strength * 0.32;
              } else {
                // Gentle tangential swirl + slight attraction
                p.vx += (-normY * 0.14 + normX * 0.04) * strength;
                p.vy += (normX * 0.14 + normY * 0.04) * strength;
              }

              // Transfer subtle pointer momentum
              p.vx += pointer.vx * 0.015 * strength;
              p.vy += pointer.vy * 0.015 * strength;
            }
          }

          // Velocity damping & speed limit
          p.vx *= 0.965;
          p.vy *= 0.965;
          const speed = Math.hypot(p.vx, p.vy);
          if (speed > 2.4) {
            p.vx = (p.vx / speed) * 2.4;
            p.vy = (p.vy / speed) * 2.4;
          }

          p.x += p.vx;
          p.y += p.vy;

          // Wrap around edges smoothly
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Draw node
        const pulse = 0.85 + Math.sin(time * 2 + p.phase) * 0.18;
        const r = p.baseRadius * pulse;
        const rgb = palette.nodeColors[p.hueType];
        ctx.fillStyle = `rgba(${rgb}, ${isDarkRef.current ? 0.65 : 0.55})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();

        // Node-to-node graph edges
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxEdgeDist) {
            const alpha = (1 - dist / maxEdgeDist) * (isDarkRef.current ? 0.22 : 0.16);
            ctx.strokeStyle = `rgba(${palette.edgeColor}, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // Node-to-cursor live vector edges
        if (pointer.active && !prefersReducedMotion) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < cursorConnectDist) {
            const alpha = (1 - dist / cursorConnectDist) * (isDarkRef.current ? 0.48 : 0.36);
            ctx.strokeStyle = `rgba(${palette.cursorEdgeColor}, ${alpha})`;
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // 5. Harmonic click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 4.2;
        rp.alpha *= 0.955;

        ctx.strokeStyle = `rgba(${palette.rippleColor}, ${rp.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Inner harmonic echo ring
        if (rp.radius > 24) {
          ctx.strokeStyle = `rgba(${palette.cursorEdgeColor}, ${rp.alpha * 0.55})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius * 0.62, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (rp.radius >= rp.maxRadius || rp.alpha <= 0.02) {
          ripples.splice(i, 1);
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("pointercancel", handlePointerLeave);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
    />
  );
};

export default MathBackgroundCanvas;
