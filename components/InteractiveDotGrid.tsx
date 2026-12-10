"use client";

import { useEffect, useRef } from "react";

interface InteractiveDotGridProps {
  className?: string;
}

const GRID_SPACING = 38;
const EFFECT_RADIUS = 85; // Small shade radius around the pointer
const BASE_DOT_RADIUS = 1;
const MAX_DOT_RADIUS = 3;
const PUSH_STRENGTH = 12; // Clear magnetic push/interaction on nearby dots

export function InteractiveDotGrid({ className = "fixed inset-0" }: InteractiveDotGridProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    let targetX = -9999;
    let targetY = -9999;
    let currentX = -9999;
    let currentY = -9999;
    let targetIntensity = 0;
    let intensity = 0;

    let rafId: number | null = null;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const isLight =
        document.documentElement.getAttribute("data-theme") === "light";

      // Small warm shade under the moving pointer
      if (intensity > 0.005 && currentX > -5000) {
        const shade = ctx.createRadialGradient(
          currentX,
          currentY,
          0,
          currentX,
          currentY,
          EFFECT_RADIUS,
        );
        shade.addColorStop(0, `rgba(244, 209, 160, ${(0.28 * intensity).toFixed(3)})`);
        shade.addColorStop(0.55, `rgba(244, 209, 160, ${(0.09 * intensity).toFixed(3)})`);
        shade.addColorStop(1, "rgba(244, 209, 160, 0)");

        ctx.fillStyle = shade;
        ctx.beginPath();
        ctx.arc(currentX, currentY, EFFECT_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      }

      const cols = Math.ceil(width / GRID_SPACING) + 1;
      const rows = Math.ceil(height / GRID_SPACING) + 1;

      const baseColor = isLight
        ? "rgba(29, 29, 29, 0.14)"
        : "rgba(255, 255, 255, 0.16)";

      for (let r = 0; r < rows; r++) {
        const gy = r * GRID_SPACING;
        for (let c = 0; c < cols; c++) {
          const gx = c * GRID_SPACING;

          let drawX = gx;
          let drawY = gy;
          let radius = BASE_DOT_RADIUS;
          let fill = baseColor;

          if (intensity > 0.005 && currentX > -5000) {
            const dx = gx - currentX;
            const dy = gy - currentY;
            const distSq = dx * dx + dy * dy;

            if (distSq < EFFECT_RADIUS * EFFECT_RADIUS) {
              const dist = Math.sqrt(distSq);
              const t = 1 - dist / EFFECT_RADIUS;
              const eased = Math.pow(t, 1.3) * intensity;

              // Subtle displacement away from pointer
              if (dist > 0.5) {
                drawX += (dx / dist) * PUSH_STRENGTH * eased;
                drawY += (dy / dist) * PUSH_STRENGTH * eased;
              }

              // Grow & glow toward #f4d1a0
              radius = BASE_DOT_RADIUS + (MAX_DOT_RADIUS - BASE_DOT_RADIUS) * eased;
              if (isLight) {
                const alpha = 0.14 + 0.72 * eased;
                fill = `rgba(29, 29, 29, ${alpha.toFixed(3)})`;
              } else {
                const alpha = 0.16 + 0.84 * eased;
                fill = `rgba(244, 209, 160, ${alpha.toFixed(3)})`;
              }
            }
          }

          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      intensity += (targetIntensity - intensity) * (targetIntensity > intensity ? 0.22 : 0.08);

      draw();

      const posSettled =
        Math.abs(targetX - currentX) < 0.25 && Math.abs(targetY - currentY) < 0.25;
      const intensitySettled = Math.abs(targetIntensity - intensity) < 0.005;

      if (!posSettled || !intensitySettled || targetIntensity > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        intensity = 0;
        draw();
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const pointerTarget = document.elementFromPoint(e.clientX, e.clientY);
      const isOverComponent = Boolean(
        pointerTarget?.closest(
          "[data-site-navbar], nav, button, input, textarea, select, [role='button'], [class*='card'], [class*='box'], [class*='rounded'], #contact form, #education",
        ),
      );

      if (currentX < -5000) {
        currentX = x;
        currentY = y;
      }

      targetX = x;
      targetY = y;

      if (isOverComponent) {
        targetIntensity = 0;
        intensity = 0;
        if (idleTimer) clearTimeout(idleTimer);
        draw();
        startLoop();
        return;
      }

      targetIntensity = 1;

      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        targetIntensity = 0;
        startLoop();
      }, 320);

      startLoop();
    };

    const onPointerLeave = () => {
      targetIntensity = 0;
      if (idleTimer) clearTimeout(idleTimer);
      startLoop();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      if (idleTimer) clearTimeout(idleTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
